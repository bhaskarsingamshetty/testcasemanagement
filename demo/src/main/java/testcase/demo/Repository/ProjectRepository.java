package testcase.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import testcase.demo.entity.Project;

public interface ProjectRepository extends JpaRepository<Project,Integer>{
    List<Project> findByUserId(Integer userId);

}
