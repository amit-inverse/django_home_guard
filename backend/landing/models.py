from django.db import models


class LandingPage(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return self.title


class Order(models.Model):
    landing = models.ForeignKey(LandingPage, on_delete=models.CASCADE)

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)

    address = models.TextField()
    city = models.CharField(max_length=100)
    zip = models.CharField(max_length=20)

    purchase_type = models.CharField(max_length=50)
    total = models.DecimalField(max_digits=10, decimal_places=2)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.landing.title}"
