# 🚀 Distributed Task Queue System

A high-performance distributed task queue system capable of handling **10M+ tasks daily** with automatic scaling, retry mechanisms, and fault tolerance.

Built using:

* Node.js
* Redis
* Docker
* BullMQ

---

# 📌 Features

* ⚡ High-throughput task processing
* 🔁 Automatic retries with backoff
* ⏳ Delayed jobs support
* ⚖️ Rate limiting
* 📦 Distributed workers
* 🐳 Dockerized environment
* 🔄 Horizontal scaling

---

# 🏗️ Architecture

```
Client → Producer (API) → Redis Queue → Workers → Processing
```

### Components:

* **Producer**: Receives tasks via HTTP API
* **Queue (Redis)**: Stores and distributes jobs
* **Workers**: Process tasks in parallel

---

# 📁 Project Structure

```
distributed-queue/
│
├── producer/
│   └── server.js
│
├── worker/
│   └── worker.js
│
├── queue/
│   └── queue.js
│
├── docker-compose.yml
└── package.json
```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/OmariMohammedmounir/Distributed-Task-Queue-System.git
cd distributed-queue
```

### 2. Install dependencies

```bash
npm install
```

---

# 🐳 Running with Docker (Recommended)

```bash
docker-compose up --build
```

### Scale workers:

```bash
docker-compose up --scale worker=5
```

---

# 🧪 API Usage

### Create a task

```bash
curl -X POST http://localhost:3000/task \
-H "Content-Type: application/json" \
-d '{"data":"Hello Task"}'
```

### Response

```json
{
  "message": "Task added!"
}
```

---

# ⚡ Worker Processing

Workers automatically:

* Fetch tasks from Redis
* Process them
* Handle failures and retries

---

# 🔧 Configuration

### Retry & Backoff

```js
attempts: 3,
backoff: 5000
```

### Delayed Jobs

```js
delay: 10000
```

### Priority Jobs

```js
priority: 1
```

---

# 📊 Future Improvements

* 📈 Monitoring dashboard (Bull Board / Grafana)
* 🔐 Authentication & multi-user system
* ☁️ Cloud deployment (AWS / VPS)
* 📡 Metrics & logging (Prometheus)
* 🧠 AI-based task prioritization

---

# 🧾 License

This project is open-source and available under the MIT License.

---

# 👨‍💻 Author

**Mounir Omari**

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub!
