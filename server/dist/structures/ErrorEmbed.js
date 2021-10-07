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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRXJyb3JFbWJlZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9zdHJ1Y3R1cmVzL0Vycm9yRW1iZWQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFJQSxNQUFxQixVQUFVO0lBQ3BCLGdCQUFnQixDQUFDLE1BQW9CLEVBQUUsT0FBZ0IsRUFBRSxPQUFnQixFQUFFLFlBQW9CO1FBQ2xHLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ2QsS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO1lBQ3JDLE1BQU0sRUFBRTtnQkFDSixJQUFJLEVBQUUsd0VBQXdFO2dCQUM5RSxRQUFRLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzthQUMvRDtZQUNELFdBQVcsRUFBRSxlQUFlLE9BQU8sQ0FBQyxNQUFNLENBQUMsUUFBUSxhQUFhLE9BQU8sQ0FBQyxFQUFFLHdGQUF3RixZQUFZLHVIQUF1SCxPQUFPLENBQUMsV0FBVyxDQUFDLEtBQUssb0NBQW9DLEtBQUssQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxXQUFXLENBQUMsUUFBUSxJQUFJO1NBQ3JkLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssZUFBZSxDQUFDLE1BQW9CLEVBQUUsT0FBZ0IsRUFBRSxPQUFnQixFQUFFLFlBQW9CO1FBQ2pHLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ2QsS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO1lBQ3JDLE1BQU0sRUFBRTtnQkFDSixJQUFJLEVBQUUsd0VBQXdFO2dCQUM5RSxRQUFRLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzthQUMvRDtZQUNELFdBQVcsRUFBRSxlQUFlLE9BQU8sQ0FBQyxNQUFNLENBQUMsUUFBUSxhQUFhLE9BQU8sQ0FBQyxFQUFFLDZGQUE2RixZQUFZLHVIQUF1SCxPQUFPLENBQUMsV0FBVyxDQUFDLEtBQUssb0NBQW9DLEtBQUssQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxXQUFXLENBQUMsUUFBUSxJQUFJO1NBQzFkLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssc0JBQXNCLENBQUMsTUFBb0IsRUFBRSxZQUFvQixFQUFFLE9BQWdCO1FBQ3RGLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ2QsS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO1lBQ3JDLE1BQU0sRUFBRTtnQkFDSixJQUFJLEVBQUUsa0ZBQWtGO2dCQUN4RixRQUFRLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzthQUMvRDtZQUNELFdBQVcsRUFBRSxZQUFZO1NBQzVCLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssd0JBQXdCLENBQUMsTUFBb0IsRUFBRSxZQUFvQixFQUFFLE9BQWdCO1FBQ3hGLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ2QsS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO1lBQ3JDLE1BQU0sRUFBRTtnQkFDSixJQUFJLEVBQUUsc0VBQXNFO2dCQUM1RSxRQUFRLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUMsQ0FBQzthQUM5RDtZQUNELFdBQVcsRUFBRSxZQUFZO1NBQzVCLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssU0FBUyxDQUFDLE1BQW9CLEVBQUUsWUFBb0IsRUFBRSxPQUFnQjtRQUN6RSxNQUFNLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQztZQUNkLEtBQUssRUFBRSxNQUFNLENBQUMsSUFBSSxDQUFDLGtCQUFrQjtZQUNyQyxNQUFNLEVBQUU7Z0JBQ0osSUFBSSxFQUFFLDBFQUEwRTtnQkFDaEYsUUFBUSxFQUFFLE9BQU8sQ0FBQyxNQUFNLENBQUMsZ0JBQWdCLENBQUMsRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLENBQUM7YUFDL0Q7WUFDRCxXQUFXLEVBQUUsWUFBWTtTQUM1QixDQUFDLENBQUE7SUFDTixDQUFDO0NBQ0o7QUF2REQsNkJBdURDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbW1hbmQgfSBmcm9tIFwiZGlzY29yZC1ha2Fpcm9cIjtcclxuaW1wb3J0IHsgTWVzc2FnZSB9IGZyb20gXCJkaXNjb3JkLmpzXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEVycm9yRW1iZWQge1xyXG4gICAgcHVibGljIGludmFsaWRBcmd1bWVudHMoY2xpZW50OiBNYXRyaXhDbGllbnQsIGNvbW1hbmQ6IENvbW1hbmQsIG1lc3NhZ2U6IE1lc3NhZ2UsIGVycm9yTWVzc2FnZTogc3RyaW5nKSB7XHJcbiAgICAgICAgY2xpZW50LnV0aWwuZW1iZWQoe1xyXG4gICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLFxyXG4gICAgICAgICAgICBhdXRob3I6IHtcclxuICAgICAgICAgICAgICAgIG5hbWU6IFwiKipUaGlzIGNvbW1hbmQgd2FzIGNhbmNlbGxlZCBhcyB0aGUgcHJvdmlkZWQgYXJndW1lbnRzIHdlcmUgaW52YWxpZC4qKlwiLFxyXG4gICAgICAgICAgICAgICAgaWNvbl91cmw6IG1lc3NhZ2UuYXV0aG9yLmRpc3BsYXlBdmF0YXJVUkwoeyBkeW5hbWljOiB0cnVlIH0pXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBgSGV5IHRoZXJlICoqJHttZXNzYWdlLmF1dGhvci51c2VybmFtZX0qKiwgdGhlIFxcYCR7Y29tbWFuZC5pZH1cXGAgY29tbWFuZCB3YXMgY2FuY2VsbGVkIGFzIHRoZSBhcmd1bWVudHMgeW91IHByb3ZpZGVkIGZvciB0aGUgY29tbWFuZCB3ZXJlIGludmFsaWQuICR7ZXJyb3JNZXNzYWdlfSBJbiB0aGUgZnV0dXJlLCBwbGVhc2UgcHJvdmlkZSBhcmd1bWVudHMgbmVjZXNzYXJ5IHdpdGggY29tbWFuZHMgYW5kIGVuc3VyZSB0aGV5IGFyZSB2YWxpZC5cXG5cXG4qKkNvbW1hbmQgVXNhZ2U6KiogXFxgJHtjb21tYW5kLmRlc2NyaXB0aW9uLnVzYWdlfVxcYFxcbioqQ29tbWFuZCBVc2FnZSBFeGFtcGxlOioqIFxcYCR7QXJyYXkuaXNBcnJheShjb21tYW5kLmRlc2NyaXB0aW9uLmV4YW1wbGVzKSA/IGNvbW1hbmQuZGVzY3JpcHRpb24uZXhhbXBsZXNbMF0gOiBjb21tYW5kLmRlc2NyaXB0aW9uLmV4YW1wbGVzfVxcYGBcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIG1pc3NpbmdBcnVtZW50cyhjbGllbnQ6IE1hdHJpeENsaWVudCwgY29tbWFuZDogQ29tbWFuZCwgbWVzc2FnZTogTWVzc2FnZSwgZXJyb3JNZXNzYWdlOiBzdHJpbmcpIHtcclxuICAgICAgICBjbGllbnQudXRpbC5lbWJlZCh7XHJcbiAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgIGF1dGhvcjoge1xyXG4gICAgICAgICAgICAgICAgbmFtZTogXCIqKlRoaXMgY29tbWFuZCB3YXMgY2FuY2VsbGVkIGFzIG5vIHJlcXVpcmVkIGFyZ3VtZW50cyB3ZXJlIHByb3ZpZGVkLioqXCIsXHJcbiAgICAgICAgICAgICAgICBpY29uX3VybDogbWVzc2FnZS5hdXRob3IuZGlzcGxheUF2YXRhclVSTCh7IGR5bmFtaWM6IHRydWUgfSlcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGBIZXkgdGhlcmUgKioke21lc3NhZ2UuYXV0aG9yLnVzZXJuYW1lfSoqLCB0aGUgXFxgJHtjb21tYW5kLmlkfVxcYCBjb21tYW5kIHdhcyBjYW5jZWxsZWQgYXMgbm8gYXJndW1lbnRzIHRoYXQgYXJlIHJlcXVpcmVkIGZvciB0aGUgY29tbWFuZCB3ZXJlIHByb3ZpZGVkLiAke2Vycm9yTWVzc2FnZX0gSW4gdGhlIGZ1dHVyZSwgcGxlYXNlIHByb3ZpZGUgYXJndW1lbnRzIG5lY2Vzc2FyeSB3aXRoIGNvbW1hbmRzIGFuZCBlbnN1cmUgdGhleSBhcmUgdmFsaWQuXFxuXFxuKipDb21tYW5kIFVzYWdlOioqIFxcYCR7Y29tbWFuZC5kZXNjcmlwdGlvbi51c2FnZX1cXGBcXG4qKkNvbW1hbmQgVXNhZ2UgRXhhbXBsZToqKiBcXGAke0FycmF5LmlzQXJyYXkoY29tbWFuZC5kZXNjcmlwdGlvbi5leGFtcGxlcykgPyBjb21tYW5kLmRlc2NyaXB0aW9uLmV4YW1wbGVzWzBdIDogY29tbWFuZC5kZXNjcmlwdGlvbi5leGFtcGxlc31cXGBgXHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyB1c2VyUGVybWlzc2lvbnNNaXNzaW5nKGNsaWVudDogTWF0cml4Q2xpZW50LCBlcnJvck1lc3NhZ2U6IHN0cmluZywgbWVzc2FnZTogTWVzc2FnZSkge1xyXG4gICAgICAgIGNsaWVudC51dGlsLmVtYmVkKHtcclxuICAgICAgICAgICAgY29sb3I6IGNsaWVudC51dGlsLmRlZmF1bHRFbWJlZENvbG91cixcclxuICAgICAgICAgICAgYXV0aG9yOiB7XHJcbiAgICAgICAgICAgICAgICBuYW1lOiBcIioqTG9va3MgbGlrZSB5b3UncmUgbWlzc2luZyBwZXJtaXNzaW9ucyEgWW91IG11c3QgY29uc3RydWN0IGFkZGl0aW9uYWwgcHlsb25zLioqXCIsXHJcbiAgICAgICAgICAgICAgICBpY29uX3VybDogbWVzc2FnZS5hdXRob3IuZGlzcGxheUF2YXRhclVSTCh7IGR5bmFtaWM6IHRydWUgfSlcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGVycm9yTWVzc2FnZVxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgY2xpZW50UGVybWlzc2lvbnNNaXNzaW5nKGNsaWVudDogTWF0cml4Q2xpZW50LCBlcnJvck1lc3NhZ2U6IHN0cmluZywgbWVzc2FnZTogTWVzc2FnZSkge1xyXG4gICAgICAgIGNsaWVudC51dGlsLmVtYmVkKHtcclxuICAgICAgICAgICAgY29sb3I6IGNsaWVudC51dGlsLmRlZmF1bHRFbWJlZENvbG91cixcclxuICAgICAgICAgICAgYXV0aG9yOiB7XHJcbiAgICAgICAgICAgICAgICBuYW1lOiBcIkxvb2tzIGxpa2UgSSdtIG1pc3NpbmcgcGVybWlzc2lvbnMgaW4gdGhlIHNlcnZlciEgUGFydHkgdGltZSdzIG92ZXIuXCIsXHJcbiAgICAgICAgICAgICAgICBpY29uX3VybDogbWVzc2FnZS5hdXRob3IuZGlzcGxheUF2YXRhclVSTCh7IGR5bmFtaWM6IHRydWV9KVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogZXJyb3JNZXNzYWdlXHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBvd25lck9ubHkoY2xpZW50OiBNYXRyaXhDbGllbnQsIGVycm9yTWVzc2FnZTogc3RyaW5nLCBtZXNzYWdlOiBNZXNzYWdlKSB7XHJcbiAgICAgICAgY2xpZW50LnV0aWwuZW1iZWQoe1xyXG4gICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLCBcclxuICAgICAgICAgICAgYXV0aG9yOiB7XHJcbiAgICAgICAgICAgICAgICBuYW1lOiBcIllvdSBoYXZlIHJlc3RyaWN0ZWQgYWNjZXNzLiBUaGlzIGNvbW1hbmQgaXMgcmVzZXJ2ZWQgZm9yIHRoZSBWSVAncyBvbmx5LlwiLFxyXG4gICAgICAgICAgICAgICAgaWNvbl91cmw6IG1lc3NhZ2UuYXV0aG9yLmRpc3BsYXlBdmF0YXJVUkwoeyBkeW5hbWljOiB0cnVlIH0pXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBlcnJvck1lc3NhZ2VcclxuICAgICAgICB9KVxyXG4gICAgfVxyXG59OyJdfQ==
