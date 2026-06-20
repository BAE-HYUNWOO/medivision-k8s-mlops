import base64
from locust import HttpUser, between, task

# 1x1 PNG. This tests the API path; use a real X-ray image for meaningful latency numbers.
SAMPLE_PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII="
)


class MediVisionUser(HttpUser):
    wait_time = between(1, 3)

    @task(3)
    def health(self):
        self.client.get("/api/health", name="GET /api/health")

    @task(1)
    def predict(self):
        files = {"file": ("sample.png", SAMPLE_PNG, "image/png")}
        self.client.post("/api/predict", files=files, name="POST /api/predict")
