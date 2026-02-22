package testcase.demo.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import testcase.demo.Repository.ProjectRepository;
import testcase.demo.Repository.UserRepository;
import testcase.demo.dto.ProjectDTO;
import testcase.demo.entity.Project;
import testcase.demo.entity.Users;

@Service
public class ProjectService {
    @Autowired
    private ProjectRepository repo;
    @Autowired
    private UserRepository userrepo;
    public ResponseEntity<?> create(ProjectDTO data) {
        Users user = userrepo.findById(data.getUserId()).orElse(null);
        if(user==null){
            return ResponseEntity.badRequest().body("User not found");
        }
        Project project = new Project();
        project.setName(data.getName());
        project.setDescription(data.getDescription());
        project.setUser(user);
        repo.save(project);
        return ResponseEntity.ok("Project created successfully created");
    }
    public ResponseEntity<?> getbyid(Integer id) {
        Users user = userrepo.findById(id).orElse(null);
        if(user == null){
            return ResponseEntity.badRequest().body("User not found");
        }
        return ResponseEntity.ok().body(repo.findByUserId(id));
    }

}
