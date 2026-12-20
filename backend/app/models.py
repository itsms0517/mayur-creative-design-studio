from datetime import datetime, timezone
from sqlalchemy import DateTime, ForeignKey, Integer, LargeBinary, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    username: Mapped[str] = mapped_column(String(120), unique=True, nullable=False, index=True)
    password_hash: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)


class AdminSession(Base):
    """Server-side JWT session registry for instant revocation and strict validation."""

    __tablename__ = "admin_sessions"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    admin_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("admin_users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    token_jti: Mapped[str] = mapped_column(String(128), unique=True, nullable=False, index=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)


class SiteProfileModel(Base):
    __tablename__ = "site_profile"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    brand_tag: Mapped[str] = mapped_column(String(120), nullable=False)
    roles: Mapped[str] = mapped_column(String(255), nullable=False)
    year: Mapped[str] = mapped_column(String(16), nullable=False)
    email: Mapped[str] = mapped_column(String(180), nullable=False)
    whatsapp: Mapped[str] = mapped_column(String(60), nullable=False)
    instagram: Mapped[str] = mapped_column(String(120), nullable=False)
    behance: Mapped[str] = mapped_column(String(180), nullable=False)
    linkedin: Mapped[str] = mapped_column(String(220), default="", nullable=False)
    portrait_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    hero_image_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)


class PortfolioBoardModel(Base):
    __tablename__ = "portfolio_boards"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    title: Mapped[str] = mapped_column(String(140), nullable=False)
    category: Mapped[str] = mapped_column(String(120), nullable=False)
    meta_label: Mapped[str] = mapped_column(String(80), default="CATEGORY", nullable=False)
    meta_value: Mapped[str] = mapped_column(String(200), default="", nullable=False)
    layout: Mapped[str] = mapped_column(String(32), default="grid-3x3", nullable=False)
    frame_color: Mapped[str] = mapped_column(String(16), default="white", nullable=False)
    palette_json: Mapped[str] = mapped_column(Text, default="[]", nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    slots: Mapped[list["BoardImageSlotModel"]] = relationship(
        back_populates="board",
        cascade="all, delete-orphan",
        order_by="BoardImageSlotModel.slot_index",
    )


class BoardImageSlotModel(Base):
    __tablename__ = "board_image_slots"
    __table_args__ = (UniqueConstraint("board_id", "slot_index", name="uq_board_slot_index"),)

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    board_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("portfolio_boards.id", ondelete="CASCADE"), nullable=False, index=True
    )
    slot_index: Mapped[int] = mapped_column(Integer, nullable=False)
    url: Mapped[str | None] = mapped_column(Text, nullable=True)
    alt: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    caption: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    label: Mapped[str] = mapped_column(String(80), default="", nullable=False)
    theme: Mapped[str] = mapped_column(String(16), default="dark", nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    board: Mapped[PortfolioBoardModel] = relationship(back_populates="slots")


class EnquiryModel(Base):
    __tablename__ = "enquiries"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    name: Mapped[str] = mapped_column(String(140), nullable=False)
    email: Mapped[str] = mapped_column(String(180), nullable=False)
    project_type: Mapped[str] = mapped_column(String(120), default="", nullable=False)
    budget_range: Mapped[str] = mapped_column(String(120), default="", nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)


class UploadedMediaModel(Base):
    """Persistent binary image store in Neon Postgres so uploads survive Render restarts."""

    __tablename__ = "uploaded_media"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    filename: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    content_type: Mapped[str] = mapped_column(String(120), nullable=False)
    data: Mapped[bytes] = mapped_column(LargeBinary, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)
