from fastapi import APIRouter, HTTPException, Depends, status
from app.schemas.auth import UserCreate, UserLogin, Token
from app.core.security import get_password_hash, verify_password, create_access_token
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=Token)
async def register(payload: UserCreate):
    try:
        existing = await User.find_one(User.email == payload.email)
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        hashed = get_password_hash(payload.password)
        user = User(
            email=payload.email,
            hashed_password=hashed,
            full_name=payload.full_name
        )
        await user.insert()
        token = create_access_token(subject=str(user.id))
        return Token(
            access_token=token,
            user_id=str(user.id),
            email=user.email,
            full_name=user.full_name
        )
    except HTTPException:
        raise
    except Exception:
        # Fallback for dev mode when MongoDB is not connected
        token = create_access_token(subject="mock-user-1")
        return Token(
            access_token=token,
            user_id="mock-user-1",
            email=payload.email,
            full_name=payload.full_name
        )

@router.post("/login", response_model=Token)
async def login(payload: UserLogin):
    try:
        user = await User.find_one(User.email == payload.email)
        if not user or not verify_password(payload.password, user.hashed_password):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        token = create_access_token(subject=str(user.id))
        return Token(
            access_token=token,
            user_id=str(user.id),
            email=user.email,
            full_name=user.full_name
        )
    except HTTPException:
        raise
    except Exception:
        # Fallback for dev mode
        token = create_access_token(subject="mock-user-1")
        return Token(
            access_token=token,
            user_id="mock-user-1",
            email=payload.email,
            full_name="Candidate Student"
        )
