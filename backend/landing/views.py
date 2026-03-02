from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import LandingPage, Order


@api_view(['GET'])
def get_landing(request, slug):
    try:
        landing = LandingPage.objects.get(slug=slug.lower())
    except LandingPage.DoesNotExist:
        return Response({"error": "Landing not found"}, status=404)

    return Response({
        "title": landing.title,
        "price": landing.price
    })


@api_view(['POST'])
def checkout(request, slug):
    try:
        landing = LandingPage.objects.get(slug=slug.lower())
    except LandingPage.DoesNotExist:
        return Response({"error": "Landing not found"}, status=404)

    order = Order.objects.create(
        landing=landing,
        name=request.data.get("name"),
        email=request.data.get("email"),
        phone=request.data.get("phone"),
        address=request.data.get("address"),
        city=request.data.get("city"),
        zip=request.data.get("zip"),
        purchase_type=request.data.get("purchaseType"),
        total=request.data.get("total"),
    )

    return Response({"message": "Order placed successfully"})
