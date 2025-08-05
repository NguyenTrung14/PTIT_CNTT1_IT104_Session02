function displayUserInfo(user){
    const name=user.name;
    const age=user.age;
    const city=user.location?.city;
    const country=user.location?.country;
    const email=user.contact?.email || "unknown";
    const phone=user.contact?.phone || "unknown";
    const title=user.job?.title || "unknown";
    const company=user.job?.company || "unknown";

    return `${name} is ${age} year old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}`;
}