Start-Process powershell -WorkingDirectory "D:\Projects\Homify\Homify-Backend\User Service\Api Gateway" -ArgumentList '.\mvnw.cmd spring-boot:run'
Start-Process powershell -WorkingDirectory "D:\Projects\Homify\Homify-Backend\User Service\Booking Service" -ArgumentList '.\mvnw.cmd spring-boot:run'
Start-Process powershell -WorkingDirectory "D:\Projects\Homify\Homify-Backend\User Service\Property Service" -ArgumentList '.\mvnw.cmd spring-boot:run'
Start-Process powershell -WorkingDirectory "D:\Projects\Homify\Homify-Backend\User Service\User Service" -ArgumentList '.\mvnw.cmd spring-boot:run'
