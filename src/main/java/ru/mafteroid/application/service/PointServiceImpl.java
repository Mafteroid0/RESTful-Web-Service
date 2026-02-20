package ru.mafteroid.application.service;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import ru.mafteroid.application.dto.PointRequest;
import ru.mafteroid.application.dto.PointResponse;
import ru.mafteroid.application.mapper.PointMapper;
import ru.mafteroid.model.AreaChecker;
import ru.mafteroid.model.Point;
import ru.mafteroid.model.User;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class PointServiceImpl implements PointService {

    @PersistenceContext(unitName = "Lab4PU")
    private EntityManager em;

    @Override
    public PointResponse add(PointRequest request, Long userId) {
        validate(request);

        long start = System.nanoTime();
        boolean hit = AreaChecker.checkHit(request.getX(), request.getY(), request.getR());
        long executionTime = (System.nanoTime() - start) / 1_000; // микросекунды

        Point point = new Point(request.getX(), request.getY(), request.getR(), hit);
        point.setCurrentTime(Instant.now().toString());
        point.setExecutionTime(executionTime);

        User user = em.find(User.class, userId);
        point.setOwner(user);

        em.persist(point);

        return PointMapper.toResponse(point);
    }

    @Override
    public List<PointResponse> getAll(Long userId) {
        return em.createQuery("SELECT p FROM Point p WHERE p.owner.id = :userId", Point.class)
                .setParameter("userId", userId)
                .getResultList()
                .stream()
                .map(PointMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void clear(Long userId) {
        em.createQuery("DELETE FROM Point p WHERE p.owner.id = :userId")
                .setParameter("userId", userId)
                .executeUpdate();
    }

    private void validate(PointRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Запрос пустой");
        }
        if (!AreaChecker.checkRange(request.getX(), request.getY(), request.getR())) {
            throw new IllegalArgumentException("Неверные значения координат");
        }
    }
}