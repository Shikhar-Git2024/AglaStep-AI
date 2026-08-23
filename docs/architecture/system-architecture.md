# System Architecture

```
                       React Frontend (Port 5173)
                               |
                               | REST API (HTTP/JSON)
                               ↓
                   Node.js + Express (Port 5000)
                               |
                ┌──────────────┴──────────────┐
                ↓                             ↓
         MongoDB (Port 27017)       Python AI Service (Port 8000)
                                              |
                                           FastAPI
                                              |
                       ┌──────────────────────┼──────────────────────┐
                       ↓                      ↓                      ↓
                Resume Intelligence    Question Engine        Personalization
                       ↓                      ↓                      ↓
                 Candidate Profile      Evaluation           Recommendation
```

- **React Frontend**: UI, routing, state management, assessment, and interview forms.
- **Node Backend**: Auth, application database management, API gateway, HTTP client to AI service.
- **Python AI Service**: Fast API, NLP resume parser, candidate profiling intelligence, competency model, LLM provider abstraction layer.
- **MongoDB**: Data persistence.
