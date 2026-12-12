export function getAIResponse(question, weather) {
  if (!weather) {
    return "🔍 Hey! Search for a city from the Dashboard first, then I can help you out.";
  }

  const q = question.toLowerCase();

  // 🌧 Rain
  if (
    q.includes("rain") ||
    q.includes("umbrella") ||
    q.includes("raining")
  ) {
    if (weather.rainChance >= 70) {
      const responses = [
        `Yep, I'd definitely take an umbrella today ☔. There's about a ${weather.rainChance}% chance of rain in ${weather.city}.`,
        `Hmm, looks pretty rainy today 🌧️. You've got a ${weather.rainChance}% chance of rain, so don't forget your umbrella!`,
        `I'd keep that umbrella handy! ☔ Rain is quite likely today with a ${weather.rainChance}% chance.`
      ];

      return responses[Math.floor(Math.random() * responses.length)];
    }

    if (weather.rainChance >= 40) {
      const responses = [
        `You might want to carry an umbrella just in case 🌦️. There's a ${weather.rainChance}% chance of rain.`,
        `There's a decent chance of rain today 🌦️, so I'd keep an umbrella nearby.`,
        `It could go either way! 🌦️ Rain chance is around ${weather.rainChance}%, so an umbrella wouldn't hurt.`
      ];

      return responses[Math.floor(Math.random() * responses.length)];
    }

    const responses = [
      `You're probably good without an umbrella today ☀️. Rain chance is only ${weather.rainChance}%.`,
      `Looks pretty dry today! 😊 There's only a ${weather.rainChance}% chance of rain.`,
      `No need to worry about rain today ☀️. The chance is just ${weather.rainChance}%.`
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  // 🏃 Outdoor Activities
  if (
    q.includes("jog") ||
    q.includes("walk") ||
    q.includes("exercise") ||
    q.includes("outside")
  ) {
    if (
      weather.temperature >= 18 &&
      weather.temperature <= 32 &&
      weather.rainChance < 40 &&
      weather.windspeed < 25
    ) {
      const responses = [
        `Yeah, go for it! 🏃 It's ${weather.temperature}°C right now and the conditions look pretty good for a jog.`,
        `Absolutely! 😊 ${weather.temperature}°C is quite comfortable for being outside. A walk or jog sounds good.`,
        `I'd say yes! 🏃 The weather looks pretty friendly for outdoor activities right now.`,
      ];

      return responses[Math.floor(Math.random() * responses.length)];
    }

    const responses = [
      `I'd probably skip the jog for now 😅. The weather isn't looking ideal for outdoor exercise.`,
      `Hmm, maybe wait a little before heading out. ⚠️ The current conditions aren't great for exercising outside.`,
      `I'd be a bit careful with outdoor exercise today. 🌦️ The weather conditions aren't the best right now.`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  // 👕 Clothing
  if (
    q.includes("wear") ||
    q.includes("dress") ||
    q.includes("clothes") ||
    q.includes("outfit")
  ) {
    if (weather.temperature >= 32) {
      return `It's pretty warm out there! 🥵 I'd go with light cotton clothes, sunglasses and maybe a cap. Don't forget to stay hydrated! 💧`;
    }

    if (weather.temperature <= 18) {
      return `It's a little chilly today ❄️. I'd recommend a jacket or sweater and something comfortable for your legs.`;
    }

    return `Honestly, you don't need anything special today 😊. Light, comfortable clothes should be perfect for ${weather.temperature}°C weather.`;
  }

  // 🌡 Temperature
  if (
    q.includes("temperature") ||
    q.includes("hot") ||
    q.includes("cold")
  ) {
    if (weather.temperature >= 35) {
      return `It's pretty hot right now! 🔥 The temperature is ${weather.temperature}°C, so keep yourself hydrated.`;
    }

    if (weather.temperature <= 18) {
      return `It's a bit chilly today ❄️. The temperature is ${weather.temperature}°C.`;
    }

    return `It's ${weather.temperature}°C right now 😊. That's actually pretty comfortable!`;
  }

  // 🌫 Air Quality
  if (
    q.includes("aqi") ||
    q.includes("air quality") ||
    q.includes("air")
  ) {
    if (weather.aqi <= 50) {
      return `The air quality is looking good! 🟢 AQI is ${weather.aqi}, so you're generally good to enjoy the outdoors.`;
    }

    if (weather.aqi <= 100) {
      return `The AQI is ${weather.aqi}, which is moderate 🟡. Most people should be fine, but sensitive people may want to avoid long outdoor activities.`;
    }

    return `The air quality isn't great today 😕. AQI is ${weather.aqi}, so I'd avoid spending too much time outdoors if possible.`;
  }

  // 🌤 General Weather
  if (
    q.includes("weather") ||
    q.includes("summary") ||
    q.includes("today")
  ) {
    let condition;

    if (weather.temperature >= 35) {
      condition = "It's pretty hot out there 🔥.";
    } else if (weather.temperature >= 28) {
      condition = "It's warm outside 🌤️.";
    } else if (weather.temperature >= 18) {
      condition = "It's actually pretty pleasant outside 😊.";
    } else {
      condition = "It's a little chilly outside ❄️.";
    }

    return `It's ${weather.temperature}°C in ${weather.city} right now. ${condition}`;
  }

  // 🤖 Fallback
  return `Hmm, I'm not quite sure about that one 😅. Try asking me about the weather, rain, temperature, air quality, clothes, walking or jogging.`;
}