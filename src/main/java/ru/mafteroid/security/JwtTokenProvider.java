package ru.mafteroid.security;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import jakarta.ejb.Singleton;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Singleton
public class JwtTokenProvider {
    private static final String SECRET_KEY = "SuperSecretKeyForLab4Variant84375";
    private static final String ISSUER = "Lab4Server";

    public String generateToken(Long userId, String username) {
        Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);

        return JWT.create()
                .withIssuer(ISSUER)
                .withSubject(username)
                .withClaim("id", userId)
                .withIssuedAt(Instant.now())
                .withExpiresAt(Instant.now().plus(24, ChronoUnit.HOURS))
                .sign(algorithm);
    }


    public Long validateTokenAndGetUserId(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);
            JWTVerifier verifier = JWT.require(algorithm)
                    .withIssuer(ISSUER)
                    .build();

            DecodedJWT jwt = verifier.verify(token);
            return jwt.getClaim("id").asLong();

        } catch (JWTVerificationException exception) {
            throw new SecurityException("Invalid or expired token");
        }
    }
}