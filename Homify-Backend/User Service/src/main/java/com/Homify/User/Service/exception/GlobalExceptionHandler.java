//package com.Homify.User.Service.exception;
//
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.time.LocalDateTime;
//import java.util.HashMap;
//import java.util.Map;
//
//@ControllerAdvice
//public class GlobalExceptionHandler {
//
//    @ExceptionHandler(UserNotFoundException.class)
//    public ResponseEntity<Map<String, Object>> handleUserNotFound(UserNotFoundException ex) {
//
//        Map<String, Object> error = new HashMap<>();
//        error.put("timestamp", LocalDateTime.now());
//        error.put("status", HttpStatus.NOT_FOUND.value());
//        error.put("message", ex.getMessage());
//
//        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
//    }
//
////    @ExceptionHandler(Exception.class)
////    public ResponseEntity<Map<String, Object>> handleGenericException(Exception ex) {
////
////        Map<String, Object> error = new HashMap<>();
////        error.put("timestamp", LocalDateTime.now());
////        error.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
////        error.put("message", "Something went wrong");
////
////        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
////    }
//        @ExceptionHandler(Exception.class)
//        public String handle(Exception e){
//
//            e.printStackTrace();
//
//            return e.getMessage();
//        }
//
//}

package com.Homify.User.Service.exception;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handle(Exception ex) {
        ex.printStackTrace();
        return ResponseEntity.badRequest().body(ex.getMessage());
    }
}

