package testcase.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import testcase.demo.entity.TestCase;

public interface TestCaseRepository extends JpaRepository<TestCase,Integer>{
    List<TestCase> findByProjectId(Integer projectId);
}
