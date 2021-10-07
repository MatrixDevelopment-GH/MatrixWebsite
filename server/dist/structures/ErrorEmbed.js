"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ErrorEmbed {
    invalidArguments(client, command, message, errorMessage) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**This command was cancelled as the provided arguments were invalid.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: `Hey there **${message.author.username}**, the \`${command.id}\` command was cancelled as the arguments you provided for the command were invalid. ${errorMessage} In the future, please provide arguments necessary with commands and ensure they are valid.\n\n**Command Usage:** \`${command.description.usage}\`\n**Command Usage Example:** \`${Array.isArray(command.description.examples) ? command.description.examples[0] : command.description.examples}\``
        });
    }
    ;
    missingAruments(client, command, message, errorMessage) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**This command was cancelled as no required arguments were provided.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: `Hey there **${message.author.username}**, the \`${command.id}\` command was cancelled as no arguments that are required for the command were provided. ${errorMessage} In the future, please provide arguments necessary with commands and ensure they are valid.\n\n**Command Usage:** \`${command.description.usage}\`\n**Command Usage Example:** \`${Array.isArray(command.description.examples) ? command.description.examples[0] : command.description.examples}\``
        });
    }
    ;
    userPermissionsMissing(client, errorMessage, message) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**Looks like you're missing permissions! You must construct additional pylons.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: errorMessage
        });
    }
    ;
    clientPermissionsMissing(client, errorMessage, message) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "Looks like I'm missing permissions in the server! Party time's over.",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: errorMessage
        });
    }
    ;
    ownerOnly(client, errorMessage, message) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "You have restricted access. This command is reserved for the VIP's only.",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: errorMessage
        });
    }
}
exports.default = ErrorEmbed;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRXJyb3JFbWJlZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3N0cnVjdHVyZXMvRXJyb3JFbWJlZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUlBLE1BQXFCLFVBQVU7SUFDcEIsZ0JBQWdCLENBQUMsTUFBb0IsRUFBRSxPQUFnQixFQUFFLE9BQWdCLEVBQUUsWUFBb0I7UUFDbEcsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUM7WUFDZCxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7WUFDckMsTUFBTSxFQUFFO2dCQUNKLElBQUksRUFBRSx3RUFBd0U7Z0JBQzlFLFFBQVEsRUFBRSxPQUFPLENBQUMsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxDQUFDO2FBQy9EO1lBQ0QsV0FBVyxFQUFFLGVBQWUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxRQUFRLGFBQWEsT0FBTyxDQUFDLEVBQUUsd0ZBQXdGLFlBQVksdUhBQXVILE9BQU8sQ0FBQyxXQUFXLENBQUMsS0FBSyxvQ0FBb0MsS0FBSyxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLElBQUk7U0FDcmQsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyxlQUFlLENBQUMsTUFBb0IsRUFBRSxPQUFnQixFQUFFLE9BQWdCLEVBQUUsWUFBb0I7UUFDakcsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUM7WUFDZCxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7WUFDckMsTUFBTSxFQUFFO2dCQUNKLElBQUksRUFBRSx3RUFBd0U7Z0JBQzlFLFFBQVEsRUFBRSxPQUFPLENBQUMsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxDQUFDO2FBQy9EO1lBQ0QsV0FBVyxFQUFFLGVBQWUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxRQUFRLGFBQWEsT0FBTyxDQUFDLEVBQUUsNkZBQTZGLFlBQVksdUhBQXVILE9BQU8sQ0FBQyxXQUFXLENBQUMsS0FBSyxvQ0FBb0MsS0FBSyxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLElBQUk7U0FDMWQsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyxzQkFBc0IsQ0FBQyxNQUFvQixFQUFFLFlBQW9CLEVBQUUsT0FBZ0I7UUFDdEYsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUM7WUFDZCxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7WUFDckMsTUFBTSxFQUFFO2dCQUNKLElBQUksRUFBRSxrRkFBa0Y7Z0JBQ3hGLFFBQVEsRUFBRSxPQUFPLENBQUMsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxDQUFDO2FBQy9EO1lBQ0QsV0FBVyxFQUFFLFlBQVk7U0FDNUIsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyx3QkFBd0IsQ0FBQyxNQUFvQixFQUFFLFlBQW9CLEVBQUUsT0FBZ0I7UUFDeEYsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUM7WUFDZCxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7WUFDckMsTUFBTSxFQUFFO2dCQUNKLElBQUksRUFBRSxzRUFBc0U7Z0JBQzVFLFFBQVEsRUFBRSxPQUFPLENBQUMsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBQyxDQUFDO2FBQzlEO1lBQ0QsV0FBVyxFQUFFLFlBQVk7U0FDNUIsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyxTQUFTLENBQUMsTUFBb0IsRUFBRSxZQUFvQixFQUFFLE9BQWdCO1FBQ3pFLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ2QsS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO1lBQ3JDLE1BQU0sRUFBRTtnQkFDSixJQUFJLEVBQUUsMEVBQTBFO2dCQUNoRixRQUFRLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzthQUMvRDtZQUNELFdBQVcsRUFBRSxZQUFZO1NBQzVCLENBQUMsQ0FBQTtJQUNOLENBQUM7Q0FDSjtBQXZERCw2QkF1REM7QUFBQSxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tbWFuZCB9IGZyb20gXCJkaXNjb3JkLWFrYWlyb1wiO1xyXG5pbXBvcnQgeyBNZXNzYWdlIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vY2xpZW50L0NsaWVudFwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXJyb3JFbWJlZCB7XHJcbiAgICBwdWJsaWMgaW52YWxpZEFyZ3VtZW50cyhjbGllbnQ6IE1hdHJpeENsaWVudCwgY29tbWFuZDogQ29tbWFuZCwgbWVzc2FnZTogTWVzc2FnZSwgZXJyb3JNZXNzYWdlOiBzdHJpbmcpIHtcclxuICAgICAgICBjbGllbnQudXRpbC5lbWJlZCh7XHJcbiAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgIGF1dGhvcjoge1xyXG4gICAgICAgICAgICAgICAgbmFtZTogXCIqKlRoaXMgY29tbWFuZCB3YXMgY2FuY2VsbGVkIGFzIHRoZSBwcm92aWRlZCBhcmd1bWVudHMgd2VyZSBpbnZhbGlkLioqXCIsXHJcbiAgICAgICAgICAgICAgICBpY29uX3VybDogbWVzc2FnZS5hdXRob3IuZGlzcGxheUF2YXRhclVSTCh7IGR5bmFtaWM6IHRydWUgfSlcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGBIZXkgdGhlcmUgKioke21lc3NhZ2UuYXV0aG9yLnVzZXJuYW1lfSoqLCB0aGUgXFxgJHtjb21tYW5kLmlkfVxcYCBjb21tYW5kIHdhcyBjYW5jZWxsZWQgYXMgdGhlIGFyZ3VtZW50cyB5b3UgcHJvdmlkZWQgZm9yIHRoZSBjb21tYW5kIHdlcmUgaW52YWxpZC4gJHtlcnJvck1lc3NhZ2V9IEluIHRoZSBmdXR1cmUsIHBsZWFzZSBwcm92aWRlIGFyZ3VtZW50cyBuZWNlc3Nhcnkgd2l0aCBjb21tYW5kcyBhbmQgZW5zdXJlIHRoZXkgYXJlIHZhbGlkLlxcblxcbioqQ29tbWFuZCBVc2FnZToqKiBcXGAke2NvbW1hbmQuZGVzY3JpcHRpb24udXNhZ2V9XFxgXFxuKipDb21tYW5kIFVzYWdlIEV4YW1wbGU6KiogXFxgJHtBcnJheS5pc0FycmF5KGNvbW1hbmQuZGVzY3JpcHRpb24uZXhhbXBsZXMpID8gY29tbWFuZC5kZXNjcmlwdGlvbi5leGFtcGxlc1swXSA6IGNvbW1hbmQuZGVzY3JpcHRpb24uZXhhbXBsZXN9XFxgYFxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgbWlzc2luZ0FydW1lbnRzKGNsaWVudDogTWF0cml4Q2xpZW50LCBjb21tYW5kOiBDb21tYW5kLCBtZXNzYWdlOiBNZXNzYWdlLCBlcnJvck1lc3NhZ2U6IHN0cmluZykge1xyXG4gICAgICAgIGNsaWVudC51dGlsLmVtYmVkKHtcclxuICAgICAgICAgICAgY29sb3I6IGNsaWVudC51dGlsLmRlZmF1bHRFbWJlZENvbG91cixcclxuICAgICAgICAgICAgYXV0aG9yOiB7XHJcbiAgICAgICAgICAgICAgICBuYW1lOiBcIioqVGhpcyBjb21tYW5kIHdhcyBjYW5jZWxsZWQgYXMgbm8gcmVxdWlyZWQgYXJndW1lbnRzIHdlcmUgcHJvdmlkZWQuKipcIixcclxuICAgICAgICAgICAgICAgIGljb25fdXJsOiBtZXNzYWdlLmF1dGhvci5kaXNwbGF5QXZhdGFyVVJMKHsgZHluYW1pYzogdHJ1ZSB9KVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogYEhleSB0aGVyZSAqKiR7bWVzc2FnZS5hdXRob3IudXNlcm5hbWV9KiosIHRoZSBcXGAke2NvbW1hbmQuaWR9XFxgIGNvbW1hbmQgd2FzIGNhbmNlbGxlZCBhcyBubyBhcmd1bWVudHMgdGhhdCBhcmUgcmVxdWlyZWQgZm9yIHRoZSBjb21tYW5kIHdlcmUgcHJvdmlkZWQuICR7ZXJyb3JNZXNzYWdlfSBJbiB0aGUgZnV0dXJlLCBwbGVhc2UgcHJvdmlkZSBhcmd1bWVudHMgbmVjZXNzYXJ5IHdpdGggY29tbWFuZHMgYW5kIGVuc3VyZSB0aGV5IGFyZSB2YWxpZC5cXG5cXG4qKkNvbW1hbmQgVXNhZ2U6KiogXFxgJHtjb21tYW5kLmRlc2NyaXB0aW9uLnVzYWdlfVxcYFxcbioqQ29tbWFuZCBVc2FnZSBFeGFtcGxlOioqIFxcYCR7QXJyYXkuaXNBcnJheShjb21tYW5kLmRlc2NyaXB0aW9uLmV4YW1wbGVzKSA/IGNvbW1hbmQuZGVzY3JpcHRpb24uZXhhbXBsZXNbMF0gOiBjb21tYW5kLmRlc2NyaXB0aW9uLmV4YW1wbGVzfVxcYGBcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIHVzZXJQZXJtaXNzaW9uc01pc3NpbmcoY2xpZW50OiBNYXRyaXhDbGllbnQsIGVycm9yTWVzc2FnZTogc3RyaW5nLCBtZXNzYWdlOiBNZXNzYWdlKSB7XHJcbiAgICAgICAgY2xpZW50LnV0aWwuZW1iZWQoe1xyXG4gICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLFxyXG4gICAgICAgICAgICBhdXRob3I6IHtcclxuICAgICAgICAgICAgICAgIG5hbWU6IFwiKipMb29rcyBsaWtlIHlvdSdyZSBtaXNzaW5nIHBlcm1pc3Npb25zISBZb3UgbXVzdCBjb25zdHJ1Y3QgYWRkaXRpb25hbCBweWxvbnMuKipcIixcclxuICAgICAgICAgICAgICAgIGljb25fdXJsOiBtZXNzYWdlLmF1dGhvci5kaXNwbGF5QXZhdGFyVVJMKHsgZHluYW1pYzogdHJ1ZSB9KVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogZXJyb3JNZXNzYWdlXHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBjbGllbnRQZXJtaXNzaW9uc01pc3NpbmcoY2xpZW50OiBNYXRyaXhDbGllbnQsIGVycm9yTWVzc2FnZTogc3RyaW5nLCBtZXNzYWdlOiBNZXNzYWdlKSB7XHJcbiAgICAgICAgY2xpZW50LnV0aWwuZW1iZWQoe1xyXG4gICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLFxyXG4gICAgICAgICAgICBhdXRob3I6IHtcclxuICAgICAgICAgICAgICAgIG5hbWU6IFwiTG9va3MgbGlrZSBJJ20gbWlzc2luZyBwZXJtaXNzaW9ucyBpbiB0aGUgc2VydmVyISBQYXJ0eSB0aW1lJ3Mgb3Zlci5cIixcclxuICAgICAgICAgICAgICAgIGljb25fdXJsOiBtZXNzYWdlLmF1dGhvci5kaXNwbGF5QXZhdGFyVVJMKHsgZHluYW1pYzogdHJ1ZX0pXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBlcnJvck1lc3NhZ2VcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIG93bmVyT25seShjbGllbnQ6IE1hdHJpeENsaWVudCwgZXJyb3JNZXNzYWdlOiBzdHJpbmcsIG1lc3NhZ2U6IE1lc3NhZ2UpIHtcclxuICAgICAgICBjbGllbnQudXRpbC5lbWJlZCh7XHJcbiAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsIFxyXG4gICAgICAgICAgICBhdXRob3I6IHtcclxuICAgICAgICAgICAgICAgIG5hbWU6IFwiWW91IGhhdmUgcmVzdHJpY3RlZCBhY2Nlc3MuIFRoaXMgY29tbWFuZCBpcyByZXNlcnZlZCBmb3IgdGhlIFZJUCdzIG9ubHkuXCIsXHJcbiAgICAgICAgICAgICAgICBpY29uX3VybDogbWVzc2FnZS5hdXRob3IuZGlzcGxheUF2YXRhclVSTCh7IGR5bmFtaWM6IHRydWUgfSlcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGVycm9yTWVzc2FnZVxyXG4gICAgICAgIH0pXHJcbiAgICB9XHJcbn07Il19