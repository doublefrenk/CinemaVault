package com.myproject.dto.errors;

public class Error {
    private final String requestId;
    private final String message;
    private final String errorCode;
    private final Object details;
    private final String timestamp;

    public Error(String requestId, String message, String errorCode, Object details, String timestamp) {
        this.requestId = requestId;
        this.message = message;
        this.errorCode = errorCode;
        this.details = details;
        this.timestamp = timestamp;
    }
    
    public String getRequestId() {
        return requestId;
    }
    public String getMessage() {
        return message;
    }
    public String getErrorCode() {
        return errorCode;
    }
    public Object getDetails() {
        return details;
    }
    public String getTimestamp() {
        return timestamp;
    }

    
}
