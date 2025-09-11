from fastapi import FastAPI
from fastapi import APIRouter
from fastapi import Depends, Query, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, delete
from typing import List
from fastapi import UploadFile, File
from sqlalchemy.dialects.postgresql import insert as pg_insert

from database.database import get_async_session
from models.models import Tasks, PriorityEnum as ModelPriorityEnum
from schemas.schemas import TaskBase, TaskResponse, TaskCreate, TaskUpdate, TaskImport

router = APIRouter(prefix="/api/todos", tags=["Todos"])


@router.get("/all", response_model=List[TaskResponse])
async def get_all_todos(
    status: str = Query("all", enum=["all", "active", "completed"]),
    session: AsyncSession = Depends(get_async_session),
):
    stmt = select(Tasks)
    if status == "active":
        stmt = stmt.where(Tasks.completed == False)
    elif status == "completed":
        stmt = stmt.where(Tasks.completed == True)
    result = await session.execute(stmt)
    tasks = result.scalars().all()
    return tasks


@router.post(
    "/create", response_model=TaskResponse, status_code=status.HTTP_201_CREATED
)
async def create_todo(
    todo: TaskCreate, session: AsyncSession = Depends(get_async_session)
):
    new_task = Tasks(
        text=todo.text,
        priority=todo.priority,
        completed=False,
    )
    session.add(new_task)
    await session.commit()
    await session.refresh(new_task)
    return new_task


@router.put("/update/{task_id}", response_model=TaskResponse)
async def update_todo(
    task_id: int,
    payload: TaskUpdate,
    session: AsyncSession = Depends(get_async_session),
):
    result = await session.execute(select(Tasks).where(Tasks.id == task_id))
    task = result.scalars().first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    data = payload.dict(exclude_unset=True)

    # Text
    if "text" in data and data["text"] is not None:
        setattr(task, "text", data["text"])

    # Completed + completed_at handling
    if "completed" in data and data["completed"] is not None:
        completed_value = bool(data["completed"])
        setattr(task, "completed", completed_value)
        from datetime import datetime, timezone

        setattr(
            task,
            "completed_at",
            datetime.now(timezone.utc) if completed_value else None,
        )

    # Priority
    if "priority" in data and data["priority"] is not None:
        pr_value = data["priority"]  # schemas PriorityEnum (str enum) or raw str
        # Normalize to model enum
        try:
            model_pr = (
                ModelPriorityEnum(pr_value)
                if not isinstance(pr_value, ModelPriorityEnum)
                else pr_value
            )
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid priority value")
        setattr(task, "priority", model_pr)

    await session.commit()
    await session.refresh(task)
    return task


@router.patch("/{task_id}/toggle", response_model=TaskResponse)
async def toggle_todo(task_id: int, session: AsyncSession = Depends(get_async_session)):
    result = await session.execute(select(Tasks).where(Tasks.id == task_id))
    task = result.scalars().first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    current_completed = bool(task.completed)
    new_completed = not current_completed
    setattr(task, "completed", new_completed)
    from datetime import datetime, timezone

    setattr(task, "completed_at", datetime.now(timezone.utc) if new_completed else None)
    await session.commit()
    await session.refresh(task)
    return task


@router.patch("/{task_id}/priority", response_model=TaskResponse)
async def update_priority(
    task_id: int,
    payload: TaskUpdate,
    session: AsyncSession = Depends(get_async_session),
):
    if payload.priority is None:
        raise HTTPException(status_code=400, detail="Priority is required")
    result = await session.execute(select(Tasks).where(Tasks.id == task_id))
    task = result.scalars().first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    try:
        model_pr = ModelPriorityEnum(payload.priority)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid priority value")
    setattr(task, "priority", model_pr)
    await session.commit()
    await session.refresh(task)
    return task


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(task_id: int, session: AsyncSession = Depends(get_async_session)):
    result = await session.execute(select(Tasks.id).where(Tasks.id == task_id))
    task_id_row = result.first()
    if not task_id_row:
        raise HTTPException(status_code=404, detail="Task not found")
    await session.execute(delete(Tasks).where(Tasks.id == task_id))
    await session.commit()
    return None


@router.delete("/completed", status_code=status.HTTP_204_NO_CONTENT)
async def clear_completed(session: AsyncSession = Depends(get_async_session)):
    await session.execute(delete(Tasks).where(Tasks.completed == True))
    await session.commit()
    return None


@router.post(
    "/import", response_model=List[TaskResponse], status_code=status.HTTP_201_CREATED
)
async def import_todos(
    items: List[TaskImport],
    session: AsyncSession = Depends(get_async_session),
):
    created = []
    from datetime import datetime

    for it in items:
        task = Tasks(
            text=it.text,
            priority=ModelPriorityEnum(it.priority),
            completed=it.completed,
        )
        # If completed true and completed_at not provided, set now
        if it.completed and it.completed_at:
            setattr(task, "completed_at", it.completed_at)
        elif it.completed and not it.completed_at:
            setattr(task, "completed_at", datetime.utcnow())
        session.add(task)
        created.append(task)
    await session.commit()
    for c in created:
        await session.refresh(c)
    return created


@router.get("/export", response_model=List[TaskResponse])
async def export_todos(session: AsyncSession = Depends(get_async_session)):
    result = await session.execute(select(Tasks))
    tasks = result.scalars().all()
    return tasks
