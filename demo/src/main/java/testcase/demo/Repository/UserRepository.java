package testcase.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import testcase.demo.entity.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {
    Users findByEmail(String email);
}
