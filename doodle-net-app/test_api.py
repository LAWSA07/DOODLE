import requests
import json

# Test data
test_image_data = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="

# Test Python API directly
print("=== Testing Python API (Port 8000) ===")
try:
    response = requests.post(
        "http://localhost:8000/api/py/predict",
        json={"imageData": test_image_data},
        headers={"Content-Type": "application/json"}
    )
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
except Exception as e:
    print(f"Error: {e}")
    print()

# Test Next.js proxy
print("=== Testing Next.js Proxy (Port 3000) ===")
try:
    response = requests.post(
        "http://localhost:3000/api/predict",
        json={"imageData": test_image_data},
        headers={"Content-Type": "application/json"}
    )
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
except Exception as e:
    print(f"Error: {e}")
    print()

print("=== Analysis ===")
print("If both responses show the same prediction and confidence, it's using the REAL model.")
print("If the Next.js response has a 'note' field mentioning 'mock data', it's using MOCK data.")

