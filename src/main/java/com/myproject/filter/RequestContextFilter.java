package com.myproject.filter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.myproject.security.RequestContext;

import jakarta.inject.Inject;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.Provider;

@Provider
public class RequestContextFilter implements ContainerRequestFilter{

    private static final Logger LOGGER  = LoggerFactory.getLogger(RequestContextFilter.class);
    
    @Inject
    RequestContext requestContext;

    @Override
    public void filter(ContainerRequestContext containerRequestContext) throws IOException {
        String requestId = UUID.randomUUID().toString();
        LocalDateTime timestamp = LocalDateTime.now();    
        
        requestContext.setRequestId(requestId);
        requestContext.setTimestamp(timestamp);

        LOGGER.info("Incoming request - requestId: {}, method: {}, timestamp: {}", 
            requestId, 
            containerRequestContext.getMethod(), 
            timestamp.toString()
        );
        
    }
    
}
