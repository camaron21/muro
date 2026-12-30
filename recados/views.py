import json
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_POST
from .models import Recado


def inicio(request):
    recados = Recado.objects.all()
    return render(request, "index.html", {"recados": recados})


@require_POST
def crear_recado(request):
    try:
        data = json.loads(request.body.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        data = request.POST

    autor = (data.get("autor") or "").strip()[:50]
    texto = (data.get("texto") or "").strip()[:280]
    avatar = (data.get("avatar") or "pikachu").strip()[:30]

    if not autor or not texto:
        return JsonResponse(
            {"error": "Autor y texto son obligatorios."},
            status=400,
        )

    recado = Recado.objects.create(
        autor=autor,
        texto=texto,
        avatar=avatar,
    )

    return JsonResponse(
        {
            "id": recado.id,
            "autor": recado.autor,
            "texto": recado.texto,
            "avatar": recado.avatar,
            "likes": recado.likes,
            "creado": recado.creado.isoformat(),
        },
        status=201,
    )
