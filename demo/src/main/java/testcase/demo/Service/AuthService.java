package testcase.demo.Service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import testcase.demo.Repository.UserRepository;
import testcase.demo.dto.Logindto;
import testcase.demo.entity.Users;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public ResponseEntity<?> signup(Users data) {

        if (userRepository.findByEmail(data.getEmail()) != null) {
            return ResponseEntity.badRequest()
                    .body("Email already registered!");
        }
        data.setStatus("ACTIVE");
        if (data.getRole() == null || data.getRole().isEmpty()) {
            data.setRole("USER");
        }
        data.setPassword(passwordEncoder.encode(data.getPassword()));
        userRepository.save(data);

        return ResponseEntity.ok("User registered successfully!");
    }

    public ResponseEntity<?> login(Logindto loginData) {

        Users user = userRepository.findByEmail(loginData.getEmail());

        if (user == null) {
            return ResponseEntity.badRequest()
                    .body("User not found!");
        }

        if (!"ACTIVE".equals(user.getStatus())) {
            return ResponseEntity.badRequest()
                    .body("User account is not active!");
        }

        if (!passwordEncoder.matches(loginData.getPassword(), user.getPassword())) {
            return ResponseEntity.badRequest()
                    .body("Invalid password!");
        }

        return ResponseEntity.ok(Map.of(
                "userId", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole()));
    }
}