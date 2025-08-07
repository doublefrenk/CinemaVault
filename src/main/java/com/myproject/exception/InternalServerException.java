package com.myproject.exception;

import jakarta.ws.rs.core.Response;

public class InternalServerException extends BaseApplicationException {

    public InternalServerException(String message, String errorCode, Object errorDetails) {
        super(message, errorCode, errorDetails);
    }

    public InternalServerException(String message, Throwable cause, String errorCode, Object errorDetails) {
        super(message, cause, errorCode, errorDetails);
    }

    @Override
    public int getHttpStatusCode() {
        return Response.Status.INTERNAL_SERVER_ERROR.getStatusCode();
    }
    
}
