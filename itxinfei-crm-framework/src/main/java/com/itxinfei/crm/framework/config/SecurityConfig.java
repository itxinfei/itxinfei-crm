package com.itxinfei.crm.framework.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.logout.LogoutFilter;
import org.springframework.web.filter.CorsFilter;
import com.itxinfei.crm.framework.security.filter.JwtAuthenticationTokenFilter;
import com.itxinfei.crm.framework.security.handle.AuthenticationEntryPointImpl;
import com.itxinfei.crm.framework.security.handle.LogoutSuccessHandlerImpl;

/**
 * spring security配置
 *
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true, securedEnabled = true)
public class SecurityConfig {
    /**
     * 自定义用户认证逻辑
     */
    @Autowired
    private UserDetailsService userDetailsService;

    /**
     * 认证失败处理类
     */
    @Autowired
    private AuthenticationEntryPointImpl unauthorizedHandler;

    /**
     * 退出处理类
     */
    @Autowired
    private LogoutSuccessHandlerImpl logoutSuccessHandler;

    /**
     * token认证过滤器
     */
    @Autowired
    private JwtAuthenticationTokenFilter authenticationTokenFilter;

    /**
     * 跨域过滤器
     */
    @Autowired
    private CorsFilter corsFilter;

    /**
     * 安全过滤链
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity httpSecurity) throws Exception {
        httpSecurity
                // CSRF禁用，因为不使用session
                .csrf(csrf -> csrf.disable())
                // 认证失败处理类
                .exceptionHandling(handler -> handler.authenticationEntryPoint(unauthorizedHandler))
                // 基于token，所以不需要session
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                // 过滤请求
                .authorizeHttpRequests(auth -> auth
                        // 对于登录login 验证码captchaImage 允许匿名访问
                        .requestMatchers("/login", "/captchaImage").anonymous()
                        .requestMatchers(HttpMethod.GET,
                                "/*.ttf", "/*.woff", "/*.gif", "/*.eot", "/*.json", "/*.woff2",
                                "/*.png", "/*.ico", "/*.svg", "/*.jpg", "/*.html",
                                "/**/*.ttf", "/**/*.woff", "/**/*.gif", "/**/*.eot", "/**/*.json", "/**/*.woff2",
                                "/**/*.png", "/**/*.ico", "/**/*.svg", "/**/*.jpg", "/**/*.html",
                                "/**/*.css", "/**/*.js").permitAll()
                        // mybatis复习相关的接口全部放行，可通过postMan测试而无需权限认证
                        .requestMatchers("/review/**", "/review").permitAll()
                        .requestMatchers("/common/downloadByMinio**").permitAll()
                        .requestMatchers("/profile/**").anonymous()
                        .requestMatchers("/common/download**").anonymous()
                        .requestMatchers("/common/download/resource**").anonymous()
                        .requestMatchers("/webjars/**").anonymous()
                        .requestMatchers("/*/api-docs", "/v3/api-docs/**", "/swagger-ui/**").anonymous()
                        .requestMatchers("/druid/**").anonymous()
                        // 除上面外的所有请求全部需要鉴权认证
                        .anyRequest().authenticated())
                .headers(headers -> headers.frameOptions(frame -> frame.disable()))
                .logout(logout -> logout.logoutUrl("/logout").logoutSuccessHandler(logoutSuccessHandler));

        // 添加JWT filter
        httpSecurity.addFilterBefore(authenticationTokenFilter, UsernamePasswordAuthenticationFilter.class);
        // 添加CORS filter
        httpSecurity.addFilterBefore(corsFilter, JwtAuthenticationTokenFilter.class);
        httpSecurity.addFilterBefore(corsFilter, LogoutFilter.class);
        return httpSecurity.build();
    }

    /**
     * 强散列哈希加密实现
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * 身份认证接口
     */
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }
}