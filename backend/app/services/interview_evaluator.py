from typing import Dict, Any, List

def evaluate_interview_response(user_message: str, previous_messages: List[Dict[str, str]], company: str) -> Dict[str, Any]:
    text_lower = user_message.lower()
    
    # Assess technical metrics
    has_metrics = any(char.isdigit() for char in user_message)
    has_keywords = any(kw in text_lower for kw in ["cache", "latency", "scale", "db", "index", "trade-off", "complexity", "amazon"])
    
    technical_score = 85 if has_keywords else 75
    clarity_score = 88 if has_metrics else 78
    
    reply_pool = [
        "That's a sound approach. In that architecture, how do you handle cache invalidation and database read replica synchronization under heavy concurrent writes?",
        "Good explanation. Could you walk me through how you measured the latency reduction and what trade-offs you considered?",
        "Understood. If the daily active traffic scaled 10x overnight, which component would bottleneck first, and how would you redesign it?"
    ]
    
    next_question = reply_pool[len(previous_messages) % len(reply_pool)]
    
    return {
        "reply": next_question,
        "interim_score": int((technical_score + clarity_score) / 2),
        "feedback_note": "Great use of concrete terminology; remember to explicitly mention trade-offs."
    }
