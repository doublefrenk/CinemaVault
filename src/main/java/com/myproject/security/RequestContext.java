package com.myproject.security;

import java.time.LocalDateTime;

import jakarta.enterprise.context.RequestScoped;

@RequestScoped
public class RequestContext {
    private String requestId;
    private LocalDateTime timestamp;
    
    public String getRequestId() {
        return requestId;
    }
    public void setRequestId(String requestId) {
        this.requestId = requestId;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    

}
