package com.lanx.service;

import com.lanx.dto.LoginRequest;
import com.lanx.dto.LoginResponse;
import com.lanx.dto.RegisterRequest;
import com.lanx.entity.User;

/**
 * 用户服务接口
 */
public interface UserService {

    /**
     * 用户注册
     */
    User register(RegisterRequest request);

    /**
     * 用户登录
     */
    LoginResponse login(LoginRequest request);

    /**
     * 根据用户名查询用户
     */
    User findByUsername(String username);

    /**
     * 根据ID查询用户
     */
    User findById(Long id);
}
