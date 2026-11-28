from django.db import models

# Create your models here.

#User creation
class Register(models.Model):
    GENDER_CHOICE = [
        ("male", "Male"),
        ("female", "Female"),
    ]
    
    ROLES = [
        ("admin", "Admin"),
        ("tenant", "Tenant"),
        ("landlord", "Landlord"),
    ]    
    firstName = models.CharField(max_length=255, null=False, blank=False)
    lastName = models.CharField(max_length=255, null=False, blank=False)
    displayName = models.CharField(max_length=255, null=False, blank=True)
    email = models.EmailField(max_length=255, null=False, blank=False, unique=True)
    gender = models.CharField(max_length=255, blank=True, choices=GENDER_CHOICE)
    role = models.CharField(max_length=255, blank=True, choices=ROLES)
    dob = models.DateField(null=True, blank=True)
    password = models.CharField(max_length=255, null=False, blank=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.email} -> {self.lastName}, {self.firstName} -> {self.role} -> {self.dob}"

    class Meta:
        indexes = [
            models.Index(fields=['email', '-created_at']),
        ]

class Home(models.Model):
    propertyName = models.CharField(max_length=255, null=False, blank=False)
    address = models.CharField(max_length=255, null=False, blank=False)
    rent = models.DecimalField(max_digits=12, decimal_places=2)
    landlord = models.ForeignKey(Register, on_delete=models.PROTECT, limit_choices_to={"role":'landlord'})
    nop = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.propertyName} -> {self.address} -> {self.landlord}"

    class Meta:
        indexes = [
            models.Index(fields=['propertyName', '-created_at'])
        ]

class Tenancy(models.Model):
    tenant = models.ForeignKey(Register, on_delete=models.PROTECT, limit_choices_to={"role":"tenant"})
    landlord = models.ForeignKey(Register, on_delete=models.PROTECT, limit_choices_to={"role":"landlord"}, related_name="owner")
    house = models.ForeignKey(Home, on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.tenant} -> {self.house} -> {self.is_active}"

    indexes = [
        models.Index(fields=['-created_at'])
    ]
    
#billing