import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'CounterApp';
  count=0;
  handleIncrement(){
    this.count=this.count+1
  }
  handleDecrement(){
    this.count=this.count-1
}
handleReset(){
    this.count=0;
}

handleCounter(val:string){
if(val=='minus'&& this.count>=1){
  this.count=this.count-1
}else if (val=='plus'){
this.count=this.count+1

}else{
  this.count=0
}


}

}
