const request=require('request');

const openWeatherMap={
    BASE_URL:"https://api.openweathermap.org/data/2.5/weather?q=",
    SECRET_KEY:"a46c183ce4926da098087e31ef1d9bdc"
}

const weatherData=(address,callback)=>{
    const url=openWeatherMap.BASE_URL+encodeURIComponent(address)+'&APPID='+openWeatherMap.SECRET_KEY;

    console.log('URL is :', url);

    request({url,json:true},(error,data)=>{
        if(error)
        {
           callback(true,'Unable to fetch the Data ! please Try Again ', error);
        }
        else
        {
            callback(false,data?.body);
        }
    })
}

module.exports=weatherData;