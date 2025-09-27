import time
import secrets
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# --- Application Setup ---
app = FastAPI()

# --- CORS Middleware ---
# This allows our web browser (Classroom Unit) to talk to our backend.
origins = ["*"]  # For PoC, we allow all origins.
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- In-Memory Storage (for PoC) ---
# In a real app, this would be a Redis cache.
# We store the current valid nonce for each room.
# Format: { "room_id": {"nonce": "...", "timestamp": ...} }
active_challenges = {}
CHALLENGE_VALIDITY_SECONDS = 2  # A nonce is valid for 2 seconds

# --- API Models ---
# Defines the structure of our request bodies
class VerificationRequest(BaseModel):
    room_id: str
    nonce: str

# --- API Endpoints ---
@app.get("/")
def read_root():
    return {"status": "Synapse Backend is running."}

@app.get("/challenge/{room_id}")
def get_challenge(room_id: str):
    """
    Generates a new, time-sensitive challenge (nonce) for a classroom.
    This is called by the Classroom Unit's display.
    """
    # Generate a secure, random 8-character string
    nonce = secrets.token_hex(4)
    
    # Get the current time
    timestamp = time.time()
    
    # Store it in our "cache"
    active_challenges[room_id] = {"nonce": nonce, "timestamp": timestamp}
    
    print(f"Generated new challenge for {room_id}: {nonce}")
    
    return {"nonce": nonce}

@app.post("/verify")
def verify_attendance(request: VerificationRequest):
    """
    Verifies a nonce submitted by a student's app.
    This is the core security check.
    """
    print(f"Received verification request for {request.room_id} with nonce: {request.nonce}")
    
    # 1. Check if a challenge for this room exists
    challenge = active_challenges.get(request.room_id)
    if not challenge:
        print("Verification FAILED: No active challenge found for this room.")
        raise HTTPException(status_code=404, detail="No active challenge for this room.")
        
    # 2. Check if the submitted nonce matches the stored one
    if challenge["nonce"] != request.nonce:
        print("Verification FAILED: Nonce mismatch.")
        raise HTTPException(status_code=400, detail="Nonce mismatch. Possible recording.")

    # 3. Check if the challenge is still valid (not expired)
    current_time = time.time()
    if current_time - challenge["timestamp"] > CHALLENGE_VALIDITY_SECONDS:
        print("Verification FAILED: Challenge expired.")
        raise HTTPException(status_code=408, detail="Challenge expired. Possible recording.")
    
    # If all checks pass, the attendance is valid!
    print("Verification SUCCESSFUL!")
    return {"status": "success", "message": "Attendance marked successfully."}