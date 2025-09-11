from sqlalchemy import Column, DateTime, Enum, Integer, String, Boolean
from sqlalchemy import func
import enum
from datetime import datetime
from database.base import Base

class PriorityEnum(enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"

class Tasks(Base):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String(500), nullable=False)
    completed = Column(Boolean, default=False, nullable=False)
    priority=Column(Enum(PriorityEnum), default=PriorityEnum.medium, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True) 