package ru.mafteroid.controller;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import ru.mafteroid.application.dto.AuthRequest;
import ru.mafteroid.application.service.AuthService;

import java.util.Collections;
import java.util.Map;

@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthController {

    @EJB
    private AuthService authService;

    @POST
    @Path("/register")
    public Response register(AuthRequest request) {
        try {
            String token = authService.register(request);
            Map<String, String> response = Collections.singletonMap("token", token);
            return Response.ok(response).build();
        } catch (IllegalArgumentException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(Collections.singletonMap("error", e.getMessage()))
                    .build();
        }
    }

    @POST
    @Path("/login")
    public Response login(AuthRequest request) {
        try {
            String token = authService.login(request);
            Map<String, String> response = Collections.singletonMap("token", token);
            return Response.ok(response).build();
        } catch (Exception e) {
            Throwable cause = e;
            while (cause.getCause() != null && (cause instanceof jakarta.ejb.EJBException)) {
                cause = cause.getCause();
            }

            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(Collections.singletonMap("error", cause.getMessage()))
                    .build();
        }
    }
}