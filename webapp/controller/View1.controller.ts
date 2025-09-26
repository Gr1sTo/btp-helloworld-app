import Controller from "sap/ui/core/mvc/Controller";
import MessageBox from "sap/m/MessageBox";

export default class View1 extends Controller {
    
    public onInit(): void {

    }

    public onPress(): void {
        MessageBox.alert("You have been alerted!");
    }
}
