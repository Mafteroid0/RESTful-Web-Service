package ru.mafteroid.controller;

import jakarta.ejb.EJB;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import ru.mafteroid.application.dto.PointRequest;
import ru.mafteroid.application.service.PointService;
import ru.mafteroid.security.JwtTokenProvider;

@Path("/points")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PointController {

    @EJB
    private PointService pointService;

    @Inject
    private JwtTokenProvider tokenProvider;

    @GET
    public Response getAllPoints(@HeaderParam("Authorization") String authHeader) {
        try {
            Long userId = getUserIdFromHeader(authHeader);
            return Response.ok(pointService.getAll(userId)).build();
        } catch (SecurityException e) {
            return Response.status(Response.Status.UNAUTHORIZED).build();
        }
    }

    @POST
    public Response addPoint(@HeaderParam("Authorization") String authHeader, PointRequest request) {
        try {
            Long userId = getUserIdFromHeader(authHeader);
            return Response.ok(pointService.add(request, userId)).build();
        } catch (SecurityException e) {
            return Response.status(Response.Status.UNAUTHORIZED).build();
        } catch (Exception e) {
            Throwable cause = e;
            while (cause.getCause() != null && (cause instanceof jakarta.ejb.EJBException)) {
                cause = cause.getCause();
            }

            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(cause.getMessage())
                    .type(MediaType.TEXT_PLAIN)
                    .build();
        }
    }

    @DELETE
    public Response clearPoints(@HeaderParam("Authorization") String authHeader) {
        try {
            Long userId = getUserIdFromHeader(authHeader);
            pointService.clear(userId);
            return Response.noContent().build();
        } catch (SecurityException e) {
            return Response.status(Response.Status.UNAUTHORIZED).build();
        }
    }

    private Long getUserIdFromHeader(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new SecurityException("No valid token found");
        }
        String token = authHeader.substring(7);
        return tokenProvider.validateTokenAndGetUserId(token);
    }
}