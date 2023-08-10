import{Component/*,createElement*/}from"react";
import{AppState}from"react-native"//todo
export class OnChange extends Component{
	constructor(props){
		super(props);
		this.cnam="OnChangeWidget";
		this.log(`constructor:beg`);
		this.hasExecutedOnStart=false;
		this.onAppStateChangeHandler=this.onAppStateChange.bind(this);		//from original mendix widget
		//this.onConnectionChangeHandler=this.onConnectionChange.bind(this);	//from original mendix widget
		this.appState=AppState.currentState;					//from original mendix widget
		this.lastOnResume=Date.now();						//from original mendix widget
		this.lastOnOnline=0;							//from original mendix widget
		this.lastOnOffline=0;							//from original mendix widget
		this.onLoadTriggered=!1;						//from original mendix widget
		this.log(`constructor:end`);

	}
	log(v){
		if(!this.props.debugon)return;
		console.info(`${this.cnam}:${v}`);
	}
	onAppStateChange(nextAppState){
	}
	componentDidMount(){
		this.log(`componentDidMount:start`);
		this.log(`componentDidMount:end`);
	}
	componentDidUpdate(prvprops,prvstate){
		this.log(`componentDidUpdate:start`);
		/* compare properties */
		//debounce - todo: per attribute or compare all attributes of the context object somehow
		//on start
		if(
			!this.hasExecutedOnStart&&
			this.props.attr_0&&this.props.attr_0.status=="available"
		){
			if(
				//<property key="onStartAction" type="action" required="false">
				this.props.onStartAction
			){
				if(
					this.props.onStartAction.canExecute&&
					this.props.onStartAction.isAuthorized&&
					!(
						this.props.onStartAction.isExecuting&&
						this.props.onStartAction.disabledDuringExecution
					)
				){
					this.log(`onStartAction:start`);
					this.hasExecutedOnStart=true;
					this.props.onStartAction.execute();
					this.log(`onStartAction:end`);
				}
			}
		}
		//on change
		if(
			prvprops.attr_0&&prvprops.attr_0.status=="available"&&
			this.props.attr_0&&this.props.attr_0.status=="available"&&
			prvprops.attr_0.value!=this.props.attr_0.value
		){
			if(
				this.props.onChangeAction
			){
				if(
					this.props.onChangeAction.canExecute&&
					this.props.onChangeAction.isAuthorized&&
					!(
						this.props.onChangeAction.isExecuting&&
						this.props.onChangeAction.disabledDuringExecution
					)
				){
					this.log(`onChangeAction:start`);
					this.props.onChangeAction.execute();
					this.log(`onChangeAction:end`);
				}
			}
		}
		this.log(`componentDidMount:end`);
	}
	componentWillUnmount(){
		this.log(`componentWillUnmount:start`);
		if(
			this.props.onCloseAction
		){
			if(
				this.props.onCloseAction.canExecute&&
				this.props.onCloseAction.isAuthorized&&
				!(
					this.props.onCloseAction.isExecuting&&
					this.props.onCloseAction.disabledDuringExecution
				)
			){
				this.log(`onCloseAction:start`);
				this.props.onCloseAction.execute();
				this.log(`onCloseAction:end`);
			}
		}
		this.log(`componentWillUnmount:end`);
	}
	render(){
		this.log(`render:start`);
		this.log(`render:end`);
		return null;
	}
}
