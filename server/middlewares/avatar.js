export function generateAvatar(name,gender) {
    const parts = name.trim().split(" ");
    const initials = parts.length >=2 ? parts[0][0] + parts[1][0]: parts[0][0] + "X";


    return gender === "MALE"
    ? `https://avatar.iran.liara.run/public/boy?username=${initials}`
    : `https://avatar.iran.liara.run/public/girl?username=${initials}`;
}