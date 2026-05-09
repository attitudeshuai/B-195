package com.lanx.config;

import com.lanx.entity.User;
import com.lanx.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * 数据初始化器 - 应用启动时自动初始化数据
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        initAdminUser();
    }

    /**
     * 初始化管理员账号
     */
    private void initAdminUser() {
        String adminUsername = "admin";
        
        if (userRepository.existsByUsername(adminUsername)) {
            log.info("管理员账号已存在，跳过初始化");
            return;
        }

        User admin = new User();
        admin.setUsername(adminUsername);
        admin.setPassword(passwordEncoder.encode("admin"));
        admin.setRole("ADMIN");

        userRepository.save(admin);
        
        log.info("=================================");
        log.info("管理员账号初始化成功！");
        log.info("用户名: admin");
        log.info("密码: admin");
        log.info("=================================");
    }
}
