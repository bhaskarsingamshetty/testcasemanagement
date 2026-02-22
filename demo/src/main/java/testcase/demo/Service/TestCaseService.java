package testcase.demo.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import testcase.demo.Repository.ProjectRepository;
import testcase.demo.Repository.TestCaseRepository;
import testcase.demo.dto.TestDTO;
import testcase.demo.entity.Project;
import testcase.demo.entity.TestCase;

@Service
public class TestCaseService {
    @Autowired
    ProjectRepository projectrepo;
    @Autowired
    TestCaseRepository repo;

    public ResponseEntity<?> createTest(TestDTO data) {
        Project project = projectrepo.findById(data.getProjectid()).orElse(null);
        if(project == null){
            return ResponseEntity.badRequest().body("project not found");
        }
        TestCase test = new TestCase();
        test.setTitle(data.getTitle());
        test.setDescription(data.getDescription());
        test.setStatus(data.getStatus());
        test.setType(data.getType());
        test.setProject(project);
        repo.save(test);
        return ResponseEntity.ok().body("Test case created successfully");
    }

    // public ResponseEntity<?> getTestCase(Integer id) {
          
    // }

}
