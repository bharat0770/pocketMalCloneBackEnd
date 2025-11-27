// import { Module } from "@nestjs/common";
// import { JwtModule } from "@nestjs/jwt";
// import { PassportModule } from "@nestjs/passport";

// @Module({
//     imports : [
//         JwtModule.register({
//             secret : "wi110f10", 
//             signOptions: {expiresIn : "1d"}, 
//         }), 
//         PassportModule
//     ],

//     providers: [AuthService, JwtStrategy], 
//     exports : [AuthService]
// })
// export class AuthModule {}