package com.lanx;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * 蓝星大学生科创项目管理系统 - 应用启动类
 */
@SpringBootApplication
@EnableJpaAuditing
public class LanxApplication {

    public static void main(String[] args) {
        SpringApplication.run(LanxApplication.class, args);
        System.out.println("=================================");
        System.out.println("蓝星系统启动成功！");
        System.out.println("访问地址：http://localhost");
        System.out.println("测试接口：http://localhost:8081/api/test/love");
        System.out.println("=================================");
    }
}
