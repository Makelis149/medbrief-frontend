from sqlalchemy.orm import relationship

from app.models.user import User
from app.models.organization import Organization

User.organization = relationship(Organization, back_populates="users")
Organization.users = relationship(
    User,
    back_populates="organization",
    cascade="all, delete-orphan"
)