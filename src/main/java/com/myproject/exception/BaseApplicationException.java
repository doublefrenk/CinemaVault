package com.myproject.exception;

public abstract class BaseApplicationException extends RuntimeException {

    private final String errorCode;
    private final Object errorDetails;

    public BaseApplicationException(String message, String errorCode, Object errorDetails){
        super(message);
        this.errorCode = errorCode;
        this.errorDetails = errorDetails;
    }

    public BaseApplicationException(String message, Throwable casuse, String errorCode, Object errorDetails){
        super(message, casuse);
        this.errorCode = errorCode;
        this.errorDetails = errorDetails;
    }

    public String getErrorCode() {
        return errorCode;
    }

    public Object getErrorDetails() {
        return errorDetails;
    }
    
    public abstract int getHttpStatusCode();
}
