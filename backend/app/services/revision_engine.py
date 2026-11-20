from datetime import datetime, timedelta, timezone
from typing import Dict, Any

SRS_INTERVALS = [1, 3, 7, 14, 30]

def calculate_next_srs_review(current_interval_days: int, is_correct: bool) -> Dict[str, Any]:
    if is_correct:
        # Move up the spaced repetition ladder
        if current_interval_days in SRS_INTERVALS:
            idx = SRS_INTERVALS.index(current_interval_days)
            next_interval = SRS_INTERVALS[min(len(SRS_INTERVALS) - 1, idx + 1)]
        else:
            next_interval = 7
        status = "mastered" if next_interval >= 14 else "reviewing"
    else:
        # Reset or regress to 1-day interval
        next_interval = 1
        status = "needs_review"
        
    next_date = datetime.now(timezone.utc) + timedelta(days=next_interval)
    
    return {
        "srs_interval_days": next_interval,
        "next_review_date": next_date,
        "mastery_status": status
    }
