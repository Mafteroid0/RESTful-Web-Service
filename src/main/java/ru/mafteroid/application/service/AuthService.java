package ru.mafteroid.application.service;

import jakarta.ejb.EJB;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import ru.mafteroid.application.dto.AuthRequest;
import ru.mafteroid.model.User;
import ru.mafteroid.security.JwtTokenProvider;
import ru.mafteroid.security.PasswordHasher;

@Stateless
public class AuthService {

    @PersistenceContext(unitName = "Lab4PU")
    private EntityManager em;

    @EJB
    private JwtTokenProvider tokenProvider;

    public String register(AuthRequest request) {
        Long count = em.createQuery("SELECT COUNT(u) FROM User u WHERE u.username = :username", Long.class)
                .setParameter("username", request.getUsername())
                .getSingleResult();
        if (count > 0) {
            throw new IllegalArgumentException("Пользователь с таким именем уже существует");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(PasswordHasher.hash(request.getPassword()));

        em.persist(user);
        em.flush();

        return tokenProvider.generateToken(user.getId(), user.getUsername());
    }

    public String login(AuthRequest request) {
        java.util.List<User> users = em.createQuery("SELECT u FROM User u WHERE u.username = :username", User.class)
                .setParameter("username", request.getUsername())
                .getResultList();

        if (users.isEmpty()) {
            throw new IllegalArgumentException("Пользователь не найден");
        }

        User user = users.get(0);

        String expectedHash = PasswordHasher.hash(request.getPassword());
        if (!user.getPassword().equals(expectedHash)) {
            throw new IllegalArgumentException("Неверный пароль");
        }

        return tokenProvider.generateToken(user.getId(), user.getUsername());
    }
}