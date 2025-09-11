from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from enum import Enum


class PriorityEnum(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class TaskBase(BaseModel):
    text: str = Field(
        ..., min_length=1, max_length=500, description="The text of the task"
    )
    priority: PriorityEnum = Field(
        default=PriorityEnum.MEDIUM, description="The priority of the task"
    )
    completed: bool = Field(
        default=False, description="The completion status of the task"
    )
    completed_at: Optional[datetime] = Field(
        default=None, description="The timestamp when the task was completed"
    )
    created_at: Optional[datetime] = Field(
        default=None, description="The timestamp when the task was created"
    )
    updated_at: Optional[datetime] = Field(
        default=None, description="The timestamp when the task was last updated"
    )


class TaskCreate(BaseModel):
    """Schema for creating a new task (client should not send timestamps)."""

    text: str = Field(..., min_length=1, max_length=500)
    priority: PriorityEnum = Field(default=PriorityEnum.MEDIUM)


class TaskUpdate(BaseModel):
    """Schema for partial updates (PUT used here as partial update)."""

    text: Optional[str] = Field(default=None, min_length=1, max_length=500)
    completed: Optional[bool] = None
    priority: Optional[PriorityEnum] = None


class TaskImport(BaseModel):
    text: str = Field(..., min_length=1, max_length=500)
    priority: PriorityEnum = Field(default=PriorityEnum.MEDIUM)
    completed: bool = Field(default=False)
    created_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None


class TaskResponse(TaskBase):
    id: int

    class Config:
        orm_mode = True
        allow_population_by_field_name = True
