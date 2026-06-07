import PasswordValidator from "password-validator";

const PasswordValidatorFunc = (password) => {
    // Create a schema
    var schema = new PasswordValidator();

    // Add properties to it
    schema
    .is().min(6)                                    // Minimum length 6
    .is().max(10)                                  // Maximum length 10
    .has().uppercase()                              // Must have uppercase letters
    .has().lowercase()                              // Must have lowercase letters
    .has().digits(1)                                // Must have One digits
    .has().not().spaces()                           // Should not have spaces
    .is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values

    return {
        isValid: schema.validate(password),
        failedRules: schema.validate(password, { list: true })
    };

    
}

export {PasswordValidatorFunc};
