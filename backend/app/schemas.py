from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str = Field(min_length=1, max_length=120)
    password: str = Field(min_length=1, max_length=255)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    username: str


class AdminMeResponse(BaseModel):
    id: str
    username: str


class BoardSlotOut(BaseModel):
    id: str
    url: str | None = None
    alt: str = ""
    caption: str = ""
    label: str = ""
    theme: str = "dark"


class BoardSlotUpdate(BaseModel):
    alt: str | None = None
    caption: str | None = None
    label: str | None = None
    theme: str | None = None


class PortfolioBoardOut(BaseModel):
    id: str
    title: str
    category: str
    metaLabel: str
    metaValue: str
    layout: str
    frameColor: str
    palette: list[str] = []
    slots: list[BoardSlotOut] = []


class PortfolioBoardCreate(BaseModel):
    title: str = Field(min_length=1, max_length=140)
    category: str = "Projects"
    metaLabel: str = "CATEGORY"
    metaValue: str = "Custom Upload"
    layout: str = "grid-3x3"
    frameColor: str = "white"
    palette: list[str] = []


class PortfolioBoardUpdate(BaseModel):
    title: str | None = None
    category: str | None = None
    metaLabel: str | None = None
    metaValue: str | None = None
    frameColor: str | None = None
    palette: list[str] | None = None


class BoardReorderRequest(BaseModel):
    boardIds: list[str] = Field(min_length=1)


class SiteProfileOut(BaseModel):
    name: str
    brandTag: str
    roles: str
    year: str
    email: str
    whatsapp: str
    instagram: str
    behance: str
    linkedin: str = ""
    portraitUrl: str | None = None
    heroImageUrl: str | None = None


class SiteProfileUpdate(BaseModel):
    name: str | None = None
    brandTag: str | None = None
    roles: str | None = None
    year: str | None = None
    email: str | None = None
    whatsapp: str | None = None
    instagram: str | None = None
    behance: str | None = None
    linkedin: str | None = None


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=140)
    email: str = Field(min_length=3, max_length=180)
    projectType: str = ""
    budgetRange: str = ""
    message: str = Field(min_length=1, max_length=4000)
    website: str = ""  # honeypot field


class EnquiryOut(BaseModel):
    id: str
    name: str
    email: str
    projectType: str
    budgetRange: str
    message: str
    createdAt: str
