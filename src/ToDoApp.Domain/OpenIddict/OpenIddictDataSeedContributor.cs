using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using OpenIddict.Abstractions;
using ToDoApp.Categories;
using Volo.Abp.Data;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Domain.Repositories;
using Volo.Abp.OpenIddict;
using Volo.Abp.OpenIddict.Applications;
using Volo.Abp.OpenIddict.Scopes;
using Volo.Abp.Uow;

namespace ToDoApp.OpenIddict;

public class OpenIddictDataSeedContributor : OpenIddictDataSeedContributorBase, IDataSeedContributor, ITransientDependency
{
    private readonly IRepository<Category, Guid> _categoryRepository;

    public OpenIddictDataSeedContributor(
        IConfiguration configuration,
        IOpenIddictApplicationRepository openIddictApplicationRepository,
        IAbpApplicationManager applicationManager,
        IOpenIddictScopeRepository openIddictScopeRepository,
        IOpenIddictScopeManager scopeManager,
        IRepository<Category, Guid> categoryRepository) 
        : base(configuration, openIddictApplicationRepository, applicationManager, openIddictScopeRepository, scopeManager)
    {
        _categoryRepository = categoryRepository;
    }

    [UnitOfWork]
    public virtual async Task SeedAsync(DataSeedContext context)
    {
        // 1. Kategorileri ekle
        if (!await _categoryRepository.AnyAsync())
        {
            await _categoryRepository.InsertAsync(new Category { Name = "Ders", Color = "#6c5ce7" });
            await _categoryRepository.InsertAsync(new Category { Name = "Staj", Color = "#ffb703" });
            await _categoryRepository.InsertAsync(new Category { Name = "Kişisel", Color = "#a29bfe" });
        }

        // 2. Kendi yazdığımız yeni isimli metodları çağırıyoruz
        await SeedCustomScopesAsync();
        await SeedCustomApplicationsAsync();
    }

    private async Task SeedCustomScopesAsync() // İsim değişti: SeedCustomScopesAsync
    {
        await CreateScopesAsync(new OpenIddictScopeDescriptor 
        {
            Name = "ToDoApp", 
            DisplayName = "ToDoApp API", 
            Resources = { "ToDoApp" }
        });
    }

    private async Task SeedCustomApplicationsAsync() // İsim değişti: SeedCustomApplicationsAsync
    {
        var commonScopes = new List<string> {
            OpenIddictConstants.Permissions.Scopes.Address,
            OpenIddictConstants.Permissions.Scopes.Email,
            OpenIddictConstants.Permissions.Scopes.Phone,
            OpenIddictConstants.Permissions.Scopes.Profile,
            OpenIddictConstants.Permissions.Scopes.Roles,
            "ToDoApp"
        };

        var configurationSection = Configuration.GetSection("OpenIddict:Applications");

        var consoleAndAngularClientId = configurationSection["ToDoApp_App:ClientId"];
        if (!string.IsNullOrWhiteSpace(consoleAndAngularClientId))
        {
            var consoleAndAngularClientRootUrl = configurationSection["ToDoApp_App:RootUrl"]?.TrimEnd('/');
            await CreateOrUpdateApplicationAsync(
                applicationType: OpenIddictConstants.ApplicationTypes.Web,
                name: consoleAndAngularClientId!,
                type: OpenIddictConstants.ClientTypes.Public,
                consentType: OpenIddictConstants.ConsentTypes.Implicit,
                displayName: "Console Test / Angular Application",
                secret: null,
                grantTypes: new List<string> {
                    OpenIddictConstants.GrantTypes.AuthorizationCode,
                    OpenIddictConstants.GrantTypes.Password,
                    OpenIddictConstants.GrantTypes.ClientCredentials,
                    OpenIddictConstants.GrantTypes.RefreshToken,
                    "LinkLogin",
                    "Impersonation"
                },
                scopes: commonScopes,
                redirectUris: new List<string> { consoleAndAngularClientRootUrl },
                postLogoutRedirectUris: new List<string> { consoleAndAngularClientRootUrl },
                clientUri: consoleAndAngularClientRootUrl,
                logoUri: "/images/clients/angular.svg"
            );
        }

        var swaggerClientId = configurationSection["ToDoApp_Swagger:ClientId"];
        if (!string.IsNullOrWhiteSpace(swaggerClientId))
        {
            var swaggerRootUrl = configurationSection["ToDoApp_Swagger:RootUrl"]?.TrimEnd('/');
            await CreateOrUpdateApplicationAsync(
                applicationType: OpenIddictConstants.ApplicationTypes.Web,
                name: swaggerClientId!,
                type: OpenIddictConstants.ClientTypes.Public,
                consentType: OpenIddictConstants.ConsentTypes.Implicit,
                displayName: "Swagger Application",
                secret: null,
                grantTypes: new List<string> { OpenIddictConstants.GrantTypes.AuthorizationCode },
                scopes: commonScopes,
                redirectUris: new List<string> { $"{swaggerRootUrl}/swagger/oauth2-redirect.html" },
                clientUri: swaggerRootUrl?.TrimEnd('/') + "/swagger",
                logoUri: "/images/clients/swagger.svg"
            );
        }
    }
}