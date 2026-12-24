/** What a mirror of gold has to show in here: the fires where they stand, darkness everywhere else. */
export const MIRROR = /* glsl */ `
vec3 mirrored(vec3 R, vec3 fd, vec3 fire){ float a = dot(R, normalize(fd + 1e-4)); float band = exp(-sq((R.y - .16) / .13)) * (.55 + .45 * sin(atan(R.x, R.z) * 23.) * sin(atan(R.x, R.z) * 9. + 1.)); return fire * (.16 + 1.1 * pow(max(0., a), 3.) + 3.4 * pow(max(0., a), 26.) + 1.5 * band) + uSkyC * .05 * max(0., R.y); }
`;
