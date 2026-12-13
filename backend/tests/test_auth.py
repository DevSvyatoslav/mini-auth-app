from fastapi import status
from sqlalchemy import select

from models import User


def register_user(client, username="svyatoslav", email="svyatoslav@example.com"):
    return client.post(
        "/register",
        json={
            "username": username,
            "email": email,
            "password": "secure-password-123",
        },
    )


def test_register_returns_public_user_fields(client):
    response = register_user(client)

    assert response.status_code == status.HTTP_201_CREATED
    assert response.json() == {
        "id": 1,
        "username": "svyatoslav",
        "email": "svyatoslav@example.com",
    }


def test_frontend_is_served_by_the_backend(client):
    response = client.get("/")

    assert response.status_code == status.HTTP_200_OK
    assert 'id="loginForm"' in response.text


def test_health_check_confirms_database_is_reachable(client):
    response = client.get("/health")

    assert response.status_code == status.HTTP_200_OK
    assert response.json() == {"status": "ok"}


def test_register_rejects_short_password(client):
    response = client.post(
        "/register",
        json={
            "username": "svyatoslav",
            "email": "svyatoslav@example.com",
            "password": "short",
        },
    )

    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT


def test_register_rejects_duplicate_username_and_email(client):
    assert register_user(client).status_code == status.HTTP_201_CREATED

    duplicate_username = register_user(client, email="other@example.com")
    duplicate_email = register_user(client, username="another")

    assert duplicate_username.status_code == status.HTTP_409_CONFLICT
    assert duplicate_email.status_code == status.HTTP_409_CONFLICT


def test_login_token_can_access_current_user(client):
    register_user(client)

    response = client.post(
        "/login",
        json={"username": "svyatoslav", "password": "secure-password-123"},
    )

    assert response.status_code == status.HTTP_200_OK
    token = response.json()["access_token"]
    profile = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})

    assert profile.status_code == status.HTTP_200_OK
    assert profile.json()["username"] == "svyatoslav"


def test_login_rejects_wrong_password(client):
    register_user(client)

    response = client.post(
        "/login",
        json={"username": "svyatoslav", "password": "wrong-password"},
    )

    assert response.status_code == status.HTTP_401_UNAUTHORIZED


def test_profile_requires_a_valid_token(client):
    assert client.get("/users/me").status_code == status.HTTP_401_UNAUTHORIZED
    assert (
        client.get(
            "/users/me",
            headers={"Authorization": "Bearer invalid-token"},
        ).status_code
        == status.HTTP_401_UNAUTHORIZED
    )


def test_legacy_password_hash_is_upgraded_on_successful_login(client, test_session_factory):
    from auth import legacy_password_hash

    register_user(client)

    with test_session_factory() as db:
        user = db.scalar(select(User).where(User.username == "svyatoslav"))
        user.hashed_password = legacy_password_hash.hash("secure-password-123")
        db.commit()

    response = client.post(
        "/login",
        json={"username": "svyatoslav", "password": "secure-password-123"},
    )

    assert response.status_code == status.HTTP_200_OK
    with test_session_factory() as db:
        user = db.scalar(select(User).where(User.username == "svyatoslav"))
        assert user.hashed_password.startswith("$argon2")


def test_existing_short_password_can_still_log_in(client, test_session_factory):
    from auth import legacy_password_hash

    with test_session_factory() as db:
        db.add(
            User(
                username="old-user",
                email="old-user@example.com",
                hashed_password=legacy_password_hash.hash("123456"),
            )
        )
        db.commit()

    response = client.post(
        "/login",
        json={"username": "old-user", "password": "123456"},
    )

    assert response.status_code == status.HTTP_200_OK
