package com.myproject.exception;

import jakarta.ws.rs.core.Response;

public class ClientException extends BaseApplicationException {

    @Override
    public int getHttpStatusCode() {
       return Response.Status.BAD_REQUEST.getStatusCode();  
    }

    public ClientException(String message, String errorCode, Object errorDetails){
        super(message, errorCode, errorDetails);
    }

    public ClientException(String message, Throwable cause, String errorCode, Object errorDetails){
        super(message, cause, errorCode, errorDetails);
    }

} 