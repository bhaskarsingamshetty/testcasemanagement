package testcase.demo.Controlller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import testcase.demo.Service.TestCaseService;
import testcase.demo.dto.TestDTO;

@RestController
@RequestMapping("/TestCase")
@CrossOrigin(origins = "*")
public class TestCaseController {
    @Autowired
    TestCaseService service;
    @PostMapping("/createtest")
    public ResponseEntity<?> create(@RequestBody TestDTO data){
        return service.createTest(data);
    }
    // @GetMapping("/gettestcase/{id}")
    // public ResponseEntity<?> getTestCase(@PathVariable Integer id){
    //     return service.getTestCase(id);
    // }
}
