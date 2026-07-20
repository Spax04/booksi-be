import { LoginController } from './Login/LoginController';
import { SupportController } from './Support/SupportController';


export function LoadPublicControllers(router: any) {
  SupportController(router); // TODO throttle / debounce
  LoginController(router);
}
export function LoadControllers(router: any) {

}

export function LoadAdminControllers(router: any) {
  //AdminController(router);
}
