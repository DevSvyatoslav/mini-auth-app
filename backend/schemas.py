from pydantic import BaseModel, EmailStr, Field, validator

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6, max_length=128)

    @validator('password')
    def check_password_length(cls, v):
        if len(v) > 128:
            raise ValueError('Password too long (max 128 characters)')
        return v

class User(UserBase):
    id: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: str | None = None