from rest_framework import permissions

PROFILS_NON_VENDEURS = {"acheteur", "autre"}


class PeutPublier(permissions.BasePermission):
    message = "Votre profil ne permet pas de publier des annonces."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.profil not in PROFILS_NON_VENDEURS
        )


class EstProprietaire(permissions.BasePermission):
    message = "Vous n'êtes pas le propriétaire de cette annonce."

    def has_object_permission(self, request, view, obj):
        return obj.vendeur_id == request.user.id