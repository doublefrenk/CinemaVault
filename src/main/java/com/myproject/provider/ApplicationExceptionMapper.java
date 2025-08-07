package com.myproject.provider;

import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.myproject.dto.errors.Error;
import com.myproject.exception.BaseApplicationException;
import com.myproject.security.RequestContext;

import jakarta.annotation.Priority;
import jakarta.inject.Inject;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Provider
@Priority(1)
public class ApplicationExceptionMapper implements ExceptionMapper<BaseApplicationException> {
    
    private static final Logger LOGGER = LoggerFactory.getLogger(ApplicationExceptionMapper.class);

    @Inject
    private RequestContext requestContext;

    @Override
    public Response toResponse(BaseApplicationException exception) {
        String requestId = requestContext.getRequestId();

        if(exception.getHttpStatusCode() == Response.Status.INTERNAL_SERVER_ERROR.getStatusCode()) {
            logError(requestId, exception);
        } else {
            logWarning(requestId, exception);
        }

        Error errorResponse = new Error(
            requestId,
            exception.getMessage(),
            exception.getErrorCode(),
            exception.getErrorDetails(),
            requestContext.getTimestamp().toString()
        );

        return Response
                .status(exception.getHttpStatusCode())
                .entity(errorResponse)
                .build();
    }

    private void logError(String requestId, BaseApplicationException exception){
        Optional.ofNullable(requestId).ifPresentOrElse(
            id -> LOGGER.error("Request ID: {}, Server Error: {}", id, exception.getMessage()),
            () -> LOGGER.error("Error: {}", exception.getMessage())
        );
    }

    private void logWarning(String requestId, BaseApplicationException exception){
        Optional.ofNullable(requestId).ifPresentOrElse(
            id -> LOGGER.error("Request ID: {}, Client Error: {}", id, exception.getMessage()),
            () -> LOGGER.error("Error: {}", exception.getMessage())
        );
    }
}
