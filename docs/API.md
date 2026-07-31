# API.md

# MediaFlow API Documentation

**Version:** 1.0 (MVP)

**API Style:** REST

**Base URL (Development)**

```
http://localhost:5000/api/v1
```

**Response Format**

```
JSON
```

---

# API Principles

Every endpoint should:

* Return JSON
* Validate all input
* Return proper HTTP status codes
* Never expose internal server errors
* Return consistent response formats

---

# Response Format

## Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Something went wrong.",
  "error": {}
}
```

---

# HTTP Status Codes

| Code | Meaning                |
| ---- | ---------------------- |
| 200  | Success                |
| 201  | Created                |
| 400  | Bad Request            |
| 401  | Unauthorized           |
| 403  | Forbidden              |
| 404  | Not Found              |
| 405  | Method Not Allowed     |
| 409  | Conflict               |
| 415  | Unsupported Media Type |
| 422  | Validation Error       |
| 429  | Too Many Requests      |
| 500  | Internal Server Error  |

---

# API Version

```
/api/v1
```

Future versions

```
/api/v2
```

---

# Endpoint List

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| GET    | /health         | API health check          |
| POST   | /detect         | Detect supported platform |
| POST   | /media/info     | Fetch media information   |
| POST   | /media/download | Download selected format  |

---

# 1. Health Check

## Endpoint

```
GET /health
```

Purpose

Check whether the backend is running.

---

### Success Response

```json
{
  "success": true,
  "message": "Server is running"
}
```

---

# 2. Detect Platform

## Endpoint

```
POST /detect
```

Purpose

Validate the URL and detect the platform.

---

### Request

```json
{
  "url": "https://youtu.be/example"
}
```

---

### Success Response

```json
{
  "success": true,
  "data": {
    "platform": "youtube"
  }
}
```

Possible values

* youtube
* instagram

---

### Error

```json
{
  "success": false,
  "message": "Unsupported URL."
}
```

---

# 3. Fetch Media Information

## Endpoint

```
POST /media/info
```

Purpose

Retrieve media information and available download formats.

---

### Request

```json
{
  "url": "https://youtu.be/example"
}
```

---

### Success Response

```json
{
  "success": true,
  "data": {
    "platform": "youtube",
    "title": "Sample Video",
    "duration": 325,
    "thumbnail": "https://...",
    "author": "Channel Name",
    "formats": [
      {
        "id": "137",
        "quality": "1080p",
        "extension": "mp4",
        "filesize": 124583923,
        "audio": false
      },
      {
        "id": "22",
        "quality": "720p",
        "extension": "mp4",
        "filesize": 68324231,
        "audio": true
      }
    ]
  }
}
```

---

# Format Object

| Field     | Type    | Description         |
| --------- | ------- | ------------------- |
| id        | string  | yt-dlp format id    |
| quality   | string  | Video quality       |
| extension | string  | Container format    |
| filesize  | number  | Estimated file size |
| audio     | boolean | Contains audio      |

---

# 4. Download Media

## Endpoint

```
POST /media/download
```

Purpose

Download the selected format.

---

### Request

```json
{
  "url": "https://youtu.be/example",
  "formatId": "22"
}
```

---

### Success

Returns

```
video/mp4
```

Browser downloads file automatically.

---

# Validation Rules

## URL

Required

Maximum

```
2048 characters
```

Allowed

* YouTube
* YouTube Shorts
* Instagram Reels
* Instagram Videos

---

## formatId

Required

String

Must exist in available formats.

---

# Error Messages

## Invalid URL

```json
{
  "success": false,
  "message": "Please enter a valid URL."
}
```

---

## Unsupported Platform

```json
{
  "success": false,
  "message": "This platform is not supported."
}
```

---

## Media Not Found

```json
{
  "success": false,
  "message": "Unable to retrieve media information."
}
```

---

## Private Media

```json
{
  "success": false,
  "message": "This media is private."
}
```

---

## Download Failed

```json
{
  "success": false,
  "message": "Download failed. Please try again."
}
```

---

## Server Error

```json
{
  "success": false,
  "message": "Internal server error."
}
```

---

# Request Flow

```
Client

↓

POST /detect

↓

POST /media/info

↓

User selects quality

↓

POST /media/download

↓

Download begins
```

---

# Security

All endpoints must:

* Validate input
* Sanitize URLs
* Reject unsupported domains
* Reject malformed requests
* Prevent command injection
* Limit request size

---

# Rate Limiting

Per IP

```
100 requests / 15 minutes
```

Download Endpoint

```
10 downloads / minute
```

---

# Request Timeout

```
30 seconds
```

Download timeout handled separately.

---

# Logging

Log

* Request time
* Response time
* Endpoint
* Status code
* Errors

Do not log

* Personal information
* Downloaded files
* User IPs beyond operational needs

---

# Folder Mapping

| Route           | Controller         | Service         |
| --------------- | ------------------ | --------------- |
| /health         | HealthController   | HealthService   |
| /detect         | PlatformController | PlatformService |
| /media/info     | MediaController    | MediaService    |
| /media/download | DownloadController | DownloadService |

---

# Future Endpoints

Version 2

```
POST /playlist

POST /batch

POST /thumbnail

POST /subtitle

POST /trim

POST /convert
```

---

# API Design Rules

* Keep endpoints focused on one responsibility.
* Use meaningful endpoint names.
* Return consistent JSON structures.
* Never expose stack traces.
* Validate every request.
* Use appropriate HTTP status codes.
* Keep the API versioned.
* Design for future platform expansion.

---

# End of API.md
